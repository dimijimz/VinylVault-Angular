import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Artist } from './../models/artists.model';
import { Album } from '../models/albums.model';

@Injectable({ providedIn: 'root' })
export class MusicServiceService {

  private host = 'http://localhost:5000';

  constructor(private http: HttpClient) { }

  public getArtists(callback: (artists: Artist[]) => void): void {
    // GET /artists
    this.http.get<Artist[]>(this.host + '/artists')
      .subscribe(data => callback(data));
  }

  public getAlbums(callback: (albums: Album[]) => void): void {
    // GET /albums
    this.http.get<Album[]>(this.host + '/albums')
      .subscribe(data => callback(data));
  }

  public getAlbum(albumId: number, callback: (album: Album) => void): void {
    // GET /albums?albumId=X - the API always answers with an array
    this.http.get<Album[]>(this.host + '/albums?albumId=' + albumId)
      .subscribe(data => callback(data[0]));
  }

  public getAlbumsOfArtist(artistName: string, callback: (albums: Album[]) => void): void {
    // GET /albums/:artist
    this.http.get<Album[]>(this.host + '/albums/' + encodeURIComponent(artistName))
      .subscribe(data => callback(data));
  }

  public searchAlbumsByArtist(term: string, callback: (albums: Album[]) => void): void {
    // GET /albums/search/artist/:term
    this.http.get<Album[]>(this.host + '/albums/search/artist/' + encodeURIComponent(term))
      .subscribe(data => callback(data));
  }

  public searchAlbumsByDescription(term: string, callback: (albums: Album[]) => void): void {
    // GET /albums/search/description/:term
    this.http.get<Album[]>(this.host + '/albums/search/description/' + encodeURIComponent(term))
      .subscribe(data => callback(data));
  }

  public createAlbum(album: Album, callback: (status: number) => void): void {
    // POST /albums
    this.http.post(this.host + '/albums', album)
      .subscribe({
        next: () => callback(1),
        error: error => {
          console.error('createAlbum() failed', error);
          callback(-1);
        }
      });
  }

  public updateAlbum(album: Album, callback: (status: number) => void): void {
    // PUT /albums
    this.http.put(this.host + '/albums', album)
      .subscribe({
        next: () => callback(0),
        error: error => {
          console.error('updateAlbum() failed', error);
          callback(-1);
        }
      });
  }

  public deleteAlbum(id: number, callback: (status: number) => void): void {
    // DELETE /albums/:id
    this.http.delete(this.host + '/albums/' + id)
      .subscribe({
        next: () => callback(0),
        error: error => {
          console.error('deleteAlbum() failed', error);
          callback(-1);
        }
      });
  }
}
