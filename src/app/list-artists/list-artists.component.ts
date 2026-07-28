import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Artist } from '../models/artists.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-list-artists',
  standalone: false,
  templateUrl: './list-artists.component.html',
  styleUrl: './list-artists.component.css'
})
export class ListArtistsComponent implements OnInit {
  selectedArtist: Artist | null = null;
  artists: Artist[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: MusicServiceService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      console.log('Query params:', params);
      this.service.getArtists(artists => {
        this.artists = artists;
      });
    });
  }

  onSelectArtist(artist: Artist): void {
    this.selectedArtist = artist;
    this.router.navigate(['list-albums'], { queryParams: { artist: artist.artist } });
  }
}
