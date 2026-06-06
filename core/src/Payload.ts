import { Category, PayloadData, Severity } from './types';

export class Payload {
  constructor(private data: PayloadData) {}

  get id() { return this.data.id; }
  get category() { return this.data.category; }
  get severity() { return this.data.severity; }
  get description() { return this.data.description; }
  get fix() { return this.data.fix; }
  get quick() { return this.data.quick; }
  get template() { return this.data.template; }

  render(context: Record<string, any> = {}): string {
    let rendered = this.data.template;
    for (const [key, value] of Object.entries(context)) {
      rendered = rendered.replace(new RegExp(`{{${key}}}`, 'g'), value);
    }
    return rendered;
  }
}
