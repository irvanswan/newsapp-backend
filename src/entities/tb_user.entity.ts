import {
  Column,
  CreateDateColumn,
  Entity,
  Generated,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tb_user')
export class TbUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, nullable: false })
  @Generated('uuid')
  userId: string;

  @Column({type: 'varchar', length: 100})
  firstName: string;

  @Column({type: 'varchar', length: 100})
  lastName: string;

  @Column({type: 'date', nullable: true})
  birthDate: Date;

  @Column({type: 'enum', enum: ['male', 'female'], nullable: true})
  gender: string;

  @Column({ type: 'varchar' })
  username: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  email: string;

  @Column({type: 'varchar', unique: true, nullable: false})
  password: string;

  @Column({type: 'boolean', default: false})
  isVerified: boolean;

  @Column({type: 'varchar', nullable: false, default: 'default'})
  authType: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
