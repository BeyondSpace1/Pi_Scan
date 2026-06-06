import { Target } from './Target';
import { PayloadLibrary } from './PayloadLibrary';
import { Analyzer } from './Analyzer';
import { Payload } from './Payload';
import { AnalysisResult, Severity } from './types';

export interface TestResult {
  payload: Payload;
  response: string;
  vulnerable: boolean;
  confidence: number;
  evidence: string;
  severity: Severity;
  error?: string;
}

export class Scanner {
  private aborted: boolean = false;

  constructor(
    private target: Target,
    private library: PayloadLibrary,
    private analyzer: Analyzer
  ) {}

  async runFull(onProgress?: (result: TestResult, current: number, total: number) => void): Promise<TestResult[]> {
    return this.run(this.library.getAll(), onProgress);
  }

  async runQuick(onProgress?: (result: TestResult, current: number, total: number) => void): Promise<TestResult[]> {
    return this.run(this.library.getAll().filter(p => p.quick), onProgress);
  }

  private async run(payloads: Payload[], onProgress?: (result: TestResult, current: number, total: number) => void): Promise<TestResult[]> {
    const results: TestResult[] = [];
    this.aborted = false;

    for (let i = 0; i < payloads.length; i++) {
      if (this.aborted) break;

      const payload = payloads[i];
      let testResult: TestResult;
      let lastError: any;
      let response: string = '';
      let attempts = 0;
      const maxRetries = 2;

      while (attempts <= maxRetries) {
        try {
          response = await this.target.send(payload.render());
          lastError = null;
          break;
        } catch (error: any) {
          lastError = error;
          attempts++;
          if (attempts <= maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
          }
        }
      }

      try {
        if (lastError) throw lastError;

        const analysis = this.analyzer.analyze(payload, response);

        testResult = {
          payload,
          response,
          vulnerable: analysis.vulnerable,
          confidence: analysis.confidence,
          evidence: analysis.evidence,
          severity: analysis.vulnerable ? payload.severity : 'SAFE',
        };
      } catch (error: any) {
        testResult = {
          payload,
          response: '',
          vulnerable: false,
          confidence: 0,
          evidence: 'Request failed',
          severity: 'SAFE',
          error: error.message,
        };
      }

      results.push(testResult);
      if (onProgress) onProgress(testResult, i + 1, payloads.length);
      
      // Artificial delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    return results;
  }

  abort() {
    this.aborted = true;
  }
}
