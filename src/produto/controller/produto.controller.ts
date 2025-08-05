import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../services/produto.service";
import { ProdutoEntity } from "../entities/produto.entity";

@Controller('produto')
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) {
}

@Get()
@HttpCode(HttpStatus.OK)
findAll(): Promise< ProdutoEntity []> {   
    return this.produtoService.findAll();
}

@Get('/:id')
@HttpCode(HttpStatus.OK)
findById(@Param('id', ParseIntPipe) id: number ): Promise< ProdutoEntity > {   
    return this.produtoService.findById(id);

}
@Get('/nome/:nome')
@HttpCode(HttpStatus.OK)
findByName(@Param('nome') nome: string): Promise< ProdutoEntity []> {   
    return this.produtoService.findByName(nome);
}

@Post()
@HttpCode(HttpStatus.CREATED)
create(@Body() produto: ProdutoEntity): Promise<ProdutoEntity> {
    return this.produtoService.create(produto);
}

@Put()
@HttpCode(HttpStatus.OK)
update(@Body() produto: ProdutoEntity): Promise<ProdutoEntity> {
    return this.produtoService.update(produto);
}

@Delete('/:id')
@HttpCode(HttpStatus.NO_CONTENT)
delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.produtoService.delete(id).then(() => {});  
}


}