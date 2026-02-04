import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Generated,
} from 'typeorm';
import { TbContactMe } from '@/entities/tb_contact_me';

@Entity('tb_client')
export class TbClient {
  // 1️⃣ INTERNAL AUTO-INCREMENT ID (PRIMARY KEY)
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, nullable: false })
  @Generated('uuid')
  client_id: string;

  @Column()
  name: string; // → first_name

  @Column()
  email: string; // → last_name

  @Column()
  isVerified: boolean;

  @Column({
    type: 'timestamptz',
  })
  updatedAt: Date;

  @Column({
    type: 'timestamptz',
  })
  createdAt: Date; // → created_at

  @OneToMany(() => TbContactMe, (contact) => contact.client)
  contacts: TbContactMe[];
}
