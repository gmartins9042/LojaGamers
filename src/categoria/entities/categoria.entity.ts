import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProdutoEntity } from "../../produto/entities/produto.entity";

@Entity({ name: 'categoria' })
export class CategoriaEntity {

    @PrimaryGeneratedColumn()    
    id: number

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao: string
    

    @OneToMany(() => ProdutoEntity, (produto) => produto.categoria) 
        produto: ProdutoEntity[]

    
}