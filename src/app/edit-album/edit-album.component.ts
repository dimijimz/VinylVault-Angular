import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Album } from '../models/albums.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-edit-album',
  standalone: false,
  templateUrl: './edit-album.component.html',
  styleUrl: './edit-album.component.css'
})
export class EditAlbumComponent implements OnInit {
  album: Album | null = null;
  isLoading: boolean = true;
  wasSubmitted: boolean = false;
  status: number | null = null;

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

  public onSubmit(): void {
    if (!this.album) {
      return;
    }
    console.log(this.album);
    this.service.updateAlbum(this.album, status => {
      console.log("The return from updateAlbum() was " + status);
      this.status = status;
      this.wasSubmitted = true;
    });
  }
}
