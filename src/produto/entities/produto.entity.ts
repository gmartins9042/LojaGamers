import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CategoriaEntity } from "../../categoria/entities/categoria.entity";

@Entity({ name: 'produto' })

export class ProdutoEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column(
        "decimal", { precision: 10, scale: 2, nullable: false }
    )
    preco: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    descricao: string;

    @IsNotEmpty()
    @Column({ type: 'int', nullable: false })
    estoque: number;

    @ManyToOne(() => CategoriaEntity, (categoria) => categoria.produto, { 
        onDelete: 'CASCADE',  
    })
    categoria: CategoriaEntity;
}