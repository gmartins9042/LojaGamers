import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { CategoriaEntity } from "../entities/categoria.entity";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(CategoriaEntity)
        private produtoRepository: Repository<CategoriaEntity>
    ) { }

    async findAll(): Promise<CategoriaEntity[]> {
        return await this.produtoRepository.find({
            relations: {
                produto: true
            }
        });
    }

    async findById(id: number): Promise<CategoriaEntity> {

        let produtos = await this.produtoRepository.findOne({
            where: {
                id
            },
            relations: {
                produto: true
            }
        });

        if (!produtos)
            throw new HttpException('Categoria não encontrado!', HttpStatus.NOT_FOUND);

        return produtos;
    }

    async findAllByDescricao(descricao: string): Promise<CategoriaEntity[]> {
        return await this.produtoRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            },
            relations: {
                produto: true
            }
        })
    }

    async create(CategoriaEntity : CategoriaEntity): Promise<CategoriaEntity> {
        return await this.produtoRepository.save(CategoriaEntity);
    }

    async update(CategoriaEntity: CategoriaEntity): Promise<CategoriaEntity> {

        await this.findById(CategoriaEntity.id);

        return await this.produtoRepository.save(CategoriaEntity);
    }

    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id);

        return await this.produtoRepository.delete(id);

    }

}