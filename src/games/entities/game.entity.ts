import { User } from "src/users/entities/user.entity";
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { GameStatus } from "../enums";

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

    @Column({
        type: 'enum',
        enum: GameStatus,
        default: GameStatus.NOT_STARTED,
    })
    state: GameStatus;

    @ManyToOne(() => User, (user) => user.games, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({name: 'user_id'})
    user: User;

}
