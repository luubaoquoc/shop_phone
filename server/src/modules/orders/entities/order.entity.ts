import { OrderItem } from 'src/modules/orders/entities/order-item.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  Column,
} from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.orders)
  user!: User;

  @Column()
  totalPrice!: number;

  @Column({ default: 'pending' })
  status!: string;

  @OneToMany(() => OrderItem, (item) => item.order)
  items!: OrderItem[];
}
