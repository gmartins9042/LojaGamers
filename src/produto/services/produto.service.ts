import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ProdutoEntity } from "../entities/produto.entity";
import { DeleteResult, ILike, Repository } from "typeorm";
import { CategoriaService } from "../../categoria/services/categoria.service";


@Injectable()
export class ProdutoService {
    
    constructor(
        @InjectRepository(ProdutoEntity)
        private produtoRepository: Repository<ProdutoEntity>,
        private readonly categoriaService: CategoriaService
    ) { }

    async findAll(): Promise<ProdutoEntity[]> {
        return this.produtoRepository.find({
            relations: {
                categoria: true
            }
        });
    }

    async findById(id: number): Promise<ProdutoEntity> {
        const produto = await this.produtoRepository.findOne({
            where:
            {
                id
            },
            relations: {
                categoria: true
            }
        });
        if(!produto)
            throw new Error('ID não encontrado');
        return produto;
    }
    async findByName(nome: string): Promise<ProdutoEntity[]> { 
        return await this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            }, 
            relations: {
                categoria: true
            }
        });
    }

    async create(produto: ProdutoEntity): Promise<ProdutoEntity> {
        
        await this.categoriaService.findById(produto.categoria.id);

        return await this.produtoRepository.save(produto);
    }

    async update( produto: ProdutoEntity): Promise<ProdutoEntity> {

        await this.findById(produto.id);

        await this.categoriaService.findById(produto.categoria.id);
        
        return await this.produtoRepository.save(produto);
    }

    async delete(id: number): Promise<DeleteResult> {
        
        await this.findById(id);

        return await this.produtoRepository.delete(id);
    }
}