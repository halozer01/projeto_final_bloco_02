import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, UseGuards } from "@nestjs/common";
import { DeleteResult } from "typeorm";
import { CategoriaService } from "../service/categoria.service";
import { Categoria } from "../entities/categoria.entity";
import { JwtAuthGuard } from "../../auth/guard/jwt-auth.guard";

@UseGuards(JwtAuthGuard)
@Controller("/categorias") 
export class CategoriaController{
    constructor(private readonly categoriaService: CategoriaService){}

    @Get() 
    @HttpCode(HttpStatus.OK)  
    findAll(): Promise<Categoria[]>{
        return this.categoriaService.findAll()
    }

    @Get( "/:id") 
    @HttpCode(HttpStatus.OK) 
    findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria>{
        return this.categoriaService.findById(id)
    }
    
    @Get( "/nome/:nome") 
    @HttpCode(HttpStatus.OK) 
    findAllByNome(@Param('nome') nome: string): Promise<Categoria[]>{
        return this.categoriaService.findAllByName(nome)
    }

   @Post() 
    @HttpCode(HttpStatus.CREATED)  
    create(@Body() categoria: Categoria): Promise<Categoria> {
        return this.categoriaService.create(categoria);
    }
    @Put('/:id')
    @HttpCode(HttpStatus.OK)
    update(@Param('id', ParseIntPipe) id: number, @Body() categoria: Categoria): Promise<Categoria> {
    categoria.id = id; // garante que o ID da URL é usado
    return this.categoriaService.update(categoria);

    }
    

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT) 
    delete(@Param('id', ParseIntPipe) id: number): Promise<DeleteResult> {
        return this.categoriaService.delete(id);
    }

}