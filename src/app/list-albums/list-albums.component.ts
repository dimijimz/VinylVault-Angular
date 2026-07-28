import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Album } from '../models/albums.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-list-albums',
  standalone: false,
  templateUrl: './list-albums.component.html',
  styleUrl: './list-albums.component.css'
})
export class ListAlbumsComponent implements OnInit {
  albums: Album[] = [];
  artist: string = '';
  isLoading: boolean = true;

  constructor(private route: ActivatedRoute, private service: MusicServiceService) { }

  ngOnInit(): void {
    // Re-read on every query param change so navigating between artists reloads
    this.route.queryParams.subscribe(params => {
      this.artist = params['artist'] ?? '';
      this.isLoading = true;

      if (this.artist) {
        this.service.getAlbumsOfArtist(this.artist, albums => {
          this.albums = albums;
          this.isLoading = false;
        });
      } else {
        this.service.getAlbums(albums => {
          this.albums = albums;
          this.isLoading = false;
        });
      }
    });
  }
}
