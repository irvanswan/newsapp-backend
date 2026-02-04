import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { TbClient } from '@/entities/tb_client.entity';

@Injectable()
export class ClientProvider {
  constructor(
    @InjectRepository(TbClient)
    private readonly clientRepo: Repository<TbClient>,
  ) {}

  async findById(id: number): Promise<TbClient | null> {
    const data = await this.clientRepo.findOne({
      where: { id },
    });
    return data; 
  }

  async findByEmail(email: string): Promise<TbClient | null> {
    const data = await this.clientRepo.findOne({
      where: { email },
    });
    return data;
  }

  async create(data: Partial<TbClient>, manager?: EntityManager): Promise<number> {
    const repository = manager
      ? manager.getRepository(TbClient)
      : this.clientRepo;
    const { id } = await repository.save(data);
    return id;
  }
}
