import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Employee {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    firstName: string;

    @Column({ length: 100 })
    lastName: string;

    @Column()
    email: string;

    @Column({ nullable: true })
    position: string;

    @Column({ type: 'date', nullable: true })
    hireDate: Date;
}
