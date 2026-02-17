import { TbUser } from "@/entities/tb_user.entity";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { EntityManager, Repository } from "typeorm";

@Injectable()
export class UserProvider {
  constructor(
    @InjectRepository(TbUser)
    private readonly table: Repository<TbUser>,
  ) {}

  async findByUserId(userId: string): Promise<TbUser | null> {
    return this.table.findOne({
      where: { userId },
    });
  }

  async findByEmail(email: string): Promise<TbUser | null> {
    return this.table.findOne({
      where: { email },
    });
  }

  async createReturnId(payload: {
    data: Partial<TbUser>;
    manager: EntityManager;
  }): Promise<number>{
    const {manager, data} = payload;
    const repository = manager.getRepository(TbUser);
    const { id } = await repository.save({
      ...data,
    })
    return id;
  }

  async updateReturnId(payload: {
    id: number;
    data: Partial<TbUser>;
    manager: EntityManager;
  }): Promise<number> {
    const { manager, id, data } = payload;
    const repository = manager.getRepository(TbUser);
    await repository.update(id, data);
    return id;
  }
}