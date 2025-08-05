import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProdutoEntity } from "./entities/produto.entity";
import { ProdutoController } from "./controller/produto.controller";
import { ProdutoService } from "./services/produto.service";
import { CategoriaEntityModule } from "../categoria/categoria.module";

@Module({
    imports: [TypeOrmModule.forFeature([ProdutoEntity]), CategoriaEntityModule],
    controllers: [ProdutoController],
    providers: [ProdutoService],
    exports: [],
})
export class ProdutoModule {}