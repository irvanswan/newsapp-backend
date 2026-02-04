import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { TbContactMe } from '@/entities/tb_contact_me';

@Injectable()
export class ContactProvider {
  constructor(
    @InjectRepository(TbContactMe)
    private readonly contactRepo: Repository<TbContactMe>,
  ) {}

  async create(
    data: {
      client_id: number;
      message: string;
    },
    manager: EntityManager,
  ): Promise<number> {
    const repository = manager
      ? manager.getRepository(TbContactMe)
      : this.contactRepo;
    const { id } = await repository.save({
      client: {
        id: data?.client_id,
      },
      message: data?.message,
    });
    return id;
  }

  findByClientId(clientId: number) {
    return this.contactRepo.findOne({
      where: { client: {
        id: clientId,
      } },
      order: { createdAt: 'DESC' },
    });
  }
}
