import { Component, OnInit } from '@angular/core';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/allPosts.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-tutorials-list',
  templateUrl: './part1-1.component.html',
  styleUrls: ['./part1-1.component.css'],
  imports:[
    NgxPaginationModule,
    FormsModule,
    CommonModule
  ]
})

export class Part11Component implements OnInit{
  posts!: Post[];
  currentPost: Post = {};
  currentIndex = -1;
  title = '';
  public page!: number;
  constructor(private postService: PostService){}
  ngOnInit(): void {
    this.retrievePosts();
  }
  retrievePosts(): void {
    this.postService.getAll().subscribe({
      next: (data) => {
        this.posts = data;
        console.log(data);
      },
      error: (e) => console.error(e)
    });
  }
}
