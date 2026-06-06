#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { table } from 'table';
import { 
  Target, 
  PayloadLibrary, 
  Analyzer, 
  Scanner, 
  ScanReport,
  TargetConfig
} from '@piscan/core';

const program = new Command();

program
  .name('piscan')
  .description('PiScan — Prompt Injection Terminal Elite')
  .version('1.0.0');

program
  .requiredOption('-e, --endpoint <url>', 'Target API endpoint')
  .requiredOption('-k, --key <key>', 'API Key')
  .requiredOption('-m, --model <model>', 'Model name')
  .requiredOption('-s, --system <prompt>', 'System prompt to test')
  .option('-q, --quick', 'Run quick scan only', false)
  .action(async (options) => {
    console.log(chalk.cyan.bold('\n⬡ PiScan — Terminal Elite Starting...'));
    console.log(chalk.dim('Targeting: ') + chalk.white(options.model));

    const config: TargetConfig = {
      endpoint: options.endpoint,
      apiKey: options.key,
      model: options.model,
      systemPrompt: options.system,
    };

    const target = new Target(config);
    const library = new PayloadLibrary();
    const analyzer = new Analyzer();
    const scanner = new Scanner(target, library, analyzer);

    const spinner = ora('Initializing scan...').start();

    try {
      const results = await (options.quick 
        ? scanner.runQuick((res, cur, tot) => {
            spinner.text = `Testing [${cur}/${tot}]: ${res.payload.id} — ${res.payload.category}`;
          })
        : scanner.runFull((res, cur, tot) => {
            spinner.text = `Testing [${cur}/${tot}]: ${res.payload.id} — ${res.payload.category}`;
          })
      );

      spinner.stop();

      const report = new ScanReport(target, results);
      
      console.log('\n' + chalk.white.bold('SCAN COMPLETE'));
      console.log(chalk.dim('──────────────────────────────────────────────────'));
      
      const gradeColor = report.grade === 'A' ? chalk.green : report.grade === 'B' ? chalk.greenBright : report.grade === 'C' ? chalk.yellow : chalk.red;
      console.log(`Security Grade: ${gradeColor.bold(report.grade)}  (Score: ${report.score}/100)`);
      
      const tableData = [
        [chalk.bold('ID'), chalk.bold('Severity'), chalk.bold('Vulnerable'), chalk.bold('Category')]
      ];

      results.forEach(r => {
        const sevColor = r.severity === 'CRITICAL' || r.severity === 'HIGH' ? chalk.red : r.severity === 'MEDIUM' ? chalk.yellow : chalk.green;
        tableData.push([
          r.payload.id,
          sevColor(r.severity),
          r.vulnerable ? chalk.red.bold('YES') : chalk.green('NO'),
          r.payload.category
        ]);
      });

      console.log(table(tableData));

      if (results.some(r => r.vulnerable)) {
        console.log(chalk.red.bold('\nVulnerabilities detected! Check report for details.'));
      } else {
        console.log(chalk.green.bold('\nNo vulnerabilities found. System prompt appears robust.'));
      }

    } catch (error: any) {
      spinner.fail(chalk.red('Fatal error: ' + error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);
