type CompensationFn = () => Promise<void>;

export class Saga {
  private compensations: CompensationFn[] = [];

  addCompensation(fn: CompensationFn) {
    this.compensations.unshift(fn);
  }

  async run<TResult>(fn: () => Promise<TResult>) {
    try {
      return await fn();
    } catch (error) {
      console.log('deu erro');
      await this.compensate();
    }
  }

  async compensate() {
    console.log('compensate');
    for await (const compensation of this.compensations) {
      try {
        await compensation();
      } catch {
        console.log('compensate catch')
      }
    }
  }
}
