
import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({ name: "tb_produto" })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 255 })
  nome: string;

  @IsNotEmpty()
  @Column({ length: 500 })
  descricao: string;

  @IsNotEmpty()
  @Column('decimal')
  preco: number;

  @IsNotEmpty()
  @Column('int')
  quantidade: number;

  @ManyToOne(() => Categoria, categoria => categoria.produtos)
  categoria: Categoria;

}



