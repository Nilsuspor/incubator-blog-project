import { injectable } from 'inversify';
import { BlogsRepository } from "../repository/blog.repository";
import { BlogInputDto } from "../dto/blog.input.dto";
import { mapBlogInputDtoToBlog } from "../utils/mappers/map-blog-input-dto-to-blog.util";
import { NotFoundException } from "../../core/exceptions/not-found.exception";

@injectable()
export class BlogsService {
  constructor(private readonly blogsRepository: BlogsRepository) {}

  async createBlog(blog: BlogInputDto): Promise<string> {
    const newBlog = {
      ...mapBlogInputDtoToBlog(blog),
      createdAt: new Date().toISOString(),
      isMembership: false,
    };

    const createdBlogId = await this.blogsRepository.createBlog(newBlog);
    return createdBlogId;
  }

  async updateBlog(id: string, body: BlogInputDto): Promise<void> {
    const updatedResult = await this.blogsRepository.updateBlog(
      id,
      mapBlogInputDtoToBlog(body),
    );
    if (!updatedResult) {
      throw new NotFoundException("Blog not found");
    }
  }

  async deleteBlog(id: string): Promise<void> {
    const isDeleted = await this.blogsRepository.deleteBlog(id);
    if (!isDeleted) {
      throw new NotFoundException("Blog not found");
    }
  }
}