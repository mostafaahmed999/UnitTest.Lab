import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { Ihero } from '../../models/ihero';
import { provideZonelessChangeDetection } from '@angular/core';

describe("hero service (for lab) http testing:", () => {

  let service: HeroServiceForLab;
  let httpMock: HttpTestingController;
  let herourl='http://localhost:3000/heroes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HeroServiceForLab,provideZonelessChangeDetection()]
    });

    service = TestBed.inject(HeroServiceForLab);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("getHeroes function: send request and receive response successfully", () => {
    let mockHeroes: Ihero[] = [
      {
          id: 1, name: 'Hero A',
          strength: 1
      },
      {
          id: 2, name: 'Hero B',
          strength: 2
      }
    ];

    service.getHeroes().subscribe(data => {
      expect(data.length).toBe(2);
      expect(data).toEqual(mockHeroes);
    });

    let req = httpMock.expectOne(herourl);
    expect(req.request.method).toBe('GET');
    req.flush(mockHeroes);
  });

  it("updateHero function: send request and receive response successfully", () => {
    let hero: Ihero = {
        id: 1, name: 'Updated Hero',
        strength: 0
    };

    service.updateHero(hero).subscribe(data => {
      expect(data).toEqual(hero);
    });

    let req = httpMock.expectOne(herourl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(hero);
    req.flush(hero);
  });
});
