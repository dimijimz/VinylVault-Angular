import { Component, OnInit } from '@angular/core';
import { Album } from '../models/albums.model';
import { Track } from '../models/tracks.model';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-create-album',
  standalone: false,
  templateUrl: './create-album.component.html',
  styleUrls: ['./create-album.component.css']
})
export class CreateAlbumComponent implements OnInit {

  album: Album = {
    albumId: 0,
    title: "",
    artist: "",
    description: "",
    year: new Date().getFullYear(),
    image: "",
    tracks: [],
  };

  tracksRaw: string = "";
  wasSubmitted: boolean = false;

  constructor(private service: MusicServiceService) { }

  ngOnInit() {
  }

  public onSubmit() {
    // Parse the Tracks and add to the Album then call the Service to create the new Album
    let tracks: Track[] = [];
    // Blank lines would now be written to the database as empty track rows
    let tracksAll = this.tracksRaw.split('\n').filter(line => line.trim().length > 0);
    for (let i = 0; i < tracksAll.length; ++i) {
      let title = "";
      let lyrics = "";
      let video = "";
      let trackInfo = tracksAll[i];
      let trackParts = trackInfo.split(':');
      if (trackParts.length == 3) {
        title = trackParts[0];
        lyrics = trackParts[1];
        video = trackParts[2];
      }
      else if (trackParts.length == 2) {
        title = trackParts[0];
        lyrics = trackParts[1];
      }
      else {
        title = trackParts[0];
      }
      tracks.push(
        { number: i + 1, title, lyrics, video }
      );
    }
    this.album.tracks = tracks;
    console.log(this.album);
    this.service.createAlbum(this.album, status => {
      console.log("The return from createAlbum() was " + status);
      this.wasSubmitted = true;
    });
  }
}
