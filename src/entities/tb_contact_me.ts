import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
} from 'typeorm';
import { TbClient } from '@/entities/tb_client.entity';

@Entity('tb_contact_me')
export class TbContactMe {
  // 1️⃣ INTERNAL AUTO-INCREMENT ID (PRIMARY KEY)
  @PrimaryGeneratedColumn()
  id: number;

  // 2️⃣ PUBLIC UUID (AUTO GENERATED)
  @Column({ type: 'uuid', unique: true, nullable: false })
  @Generated('uuid')
  contact_id: string;

  // 🔗 FK COLUMN (INTEGER, REFERENCES tb_client.id)
  @ManyToOne(() => TbClient, (client) => client.contacts, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'client_id', // FK column name
    referencedColumnName: 'id', // MUST point to PK
  })
  client: TbClient;

  // 4️⃣ MESSAGE
  @Column({ type: 'text' })
  message: string;

  // 5️⃣ TIMESTAMPS
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
