import { User } from "src/users/entities/user.entity";
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';

@Entity('games')
export class Game {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    platform: string;

    @Column()
    digital: boolean;

    @ManyToOne(() => User, (user) => user.games, {eager: true})
    @JoinColumn({name: 'user_id'})
    user: User;

}
