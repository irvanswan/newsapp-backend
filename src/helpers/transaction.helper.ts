import { DataSource, EntityManager, QueryRunner } from 'typeorm';

export class TransactionHelper {
	private queryRunner: QueryRunner | null = null;
	private manager: EntityManager | null = null;

	constructor(private readonly dataSource: DataSource) {}

	async start(): Promise<EntityManager> {
		this.queryRunner = this.dataSource.createQueryRunner();
		await this.queryRunner.connect();
		await this.queryRunner.startTransaction();
		this.manager = this.queryRunner.manager;
		return this.manager;
	}

	async commit(): Promise<void> {
		if (!this.queryRunner) {
			throw new Error('Transaction has not been started');
		}

		try {
			await this.queryRunner.commitTransaction();
		} finally {
			await this.release();
		}
	}

	async rollback(): Promise<void> {
		if (!this.queryRunner) {
			return;
		}

		try {
			await this.queryRunner.rollbackTransaction();
		} finally {
			await this.release();
		}
	}

	getManager(): EntityManager {
		if (!this.manager) {
			throw new Error('Transaction manager not initialized');
		}

		return this.manager;
	}

	private async release(): Promise<void> {
		if (!this.queryRunner) {
			return;
		}

		await this.queryRunner.release();
		this.queryRunner = null;
		this.manager = null;
	}
}