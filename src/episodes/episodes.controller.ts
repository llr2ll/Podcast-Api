import { Body, Get, Module, Param, Post, Query } from '@nestjs/common';
import { Controller } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
@Get()
  FindAll(@Query('sort') sort: 'asc' | 'desc' = 'desc', ){
    console.log(sort);
    return 'all episodes';
  }

  @Get('featured')
  findFeatured(){
    return 'featured episodes'
  }

  @Get(':id')
  findOne(@Param() id: { id: string }){
    console.log(id)
    return `episode ${id.id}`
  }

  @Post(':id')
  Create(@Body() input: any){
    console.log(input)
    return 'new episode'
  }
}