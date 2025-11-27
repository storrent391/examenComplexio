import { Component, NgModule, OnInit } from '@angular/core';
import { PostService } from '../../services/allPosts.service';
import { User } from '../../models/user.model';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel, MatOption, MatSelect } from '@angular/material/select';


@Component({
  selector: 'app-part1-2',
  standalone: true,
  imports: [FormsModule, MatFormField, MatLabel,MatSelect,MatOption],
  templateUrl: './part1-2.component.html',
  styleUrl: './part1-2.component.css'
})

export class Part12Component implements OnInit{
  users!: User[];
  user!: User;
  dmax!: number;
  dtot!: number;
  currentIndex = -1;
  constructor(private postService: PostService){}
    ngOnInit(): void {
      this.retrieveUsers();
      this.getUser4();
    }
    retrieveUsers(): void {
    this.postService.getAllUser().subscribe({
      next: (data) => {
        this.users = data;
        console.log(data);
      },
      error: (e) => console.error(e)
    });
    
  }
  getUser4(): void {
    this.postService.getAllUser4().subscribe({
      next: (user) => {
        this.user = new User;
        
        console.log(user);
      },
      error: (e) => console.error(e)
    })
  }
  calcularDistancia( userindex?: number): void{
    let user4 = this.users[4].address.geo;
    if (userindex){
      let selectedgeo = this.users[userindex].address.geo;
    let lat1 = user4.lat
    let lat2 = selectedgeo.lat
    let lng1 = user4.lng
    let lng2 = selectedgeo.lng
    let rlat = lat1-lat2;
    let rlng = lng1-lng2;
    this.dtot = Math.sqrt(rlat*rlat+rlng*rlng)
    }
    
  }
  esAprop(dmax:number, dtot: number): string{
    if (dmax > dtot){
      return "aprop"
    }
    else{
      return "lluny"
    }
  }
}
