import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Album } from '../models/albums.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-display-album',
  standalone: false,
  templateUrl: './display-album.component.html',
  styleUrl: './display-album.component.css'
})
export class DisplayAlbumComponent implements OnInit {
  album: Album | null = null;
  isLoading: boolean = true;

  constructor(private route: ActivatedRoute, private service: MusicServiceService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const albumId = Number(params.get('id'));
      this.isLoading = true;
      this.service.getAlbum(albumId, album => {
        this.album = album ?? null;
        this.isLoading = false;
      });
    });
  }
}
