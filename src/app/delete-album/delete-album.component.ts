import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Album } from '../models/albums.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-delete-album',
  standalone: false,
  templateUrl: './delete-album.component.html',
  styleUrl: './delete-album.component.css'
})
export class DeleteAlbumComponent implements OnInit {
  album: Album | null = null;
  artist: string = '';
  isLoading: boolean = true;
  wasDeleted: boolean = false;
  status: number | null = null;

  constructor(private route: ActivatedRoute, private service: MusicServiceService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const albumId = Number(params.get('id'));
      this.artist = params.get('artist') ?? '';
      this.isLoading = true;
      this.service.getAlbum(albumId, album => {
        this.album = album ?? null;
        this.isLoading = false;
      });
    });
  }

  public onDelete(): void {
    if (!this.album) {
      return;
    }
    this.service.deleteAlbum(this.album.albumId, status => {
      console.log("The return from deleteAlbum() was " + status);
      this.status = status;
      this.wasDeleted = true;
    });
  }
}
