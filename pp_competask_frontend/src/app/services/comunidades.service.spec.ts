import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LembreteEventosService } from './lembrete-eventos.service';
import { ComunidadesService } from './comunidades.service';

describe('ComunidadesService', () => {
  let service: ComunidadesService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        ComunidadesService,
        { provide: LembreteEventosService, useValue: { notificar: jasmine.createSpy('notificar') } },
      ],
    });
    service = TestBed.inject(ComunidadesService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('uploads a community image using the existing photo endpoint', () => {
    const arquivo = new File(['image'], 'comunidade.jpg', { type: 'image/jpeg' });
    let fotoDaResposta = '';
    service.atualizarFoto(12, arquivo).subscribe((comunidade) => {
      fotoDaResposta = comunidade.foto;
    });

    const requisicao = http.expectOne((request) => request.url.endsWith('/comunidades/foto/12'));
    expect(requisicao.request.method).toBe('PATCH');
    expect(requisicao.request.headers.has('Content-Type')).toBeFalse();

    const corpo = requisicao.request.body as FormData;
    expect(corpo.get('arquivo')).toBe(arquivo);

    requisicao.flush({
      id: 12,
      nome: 'Comunidade teste',
      descricao: '',
      tipoAcesso: 'PUBLICA',
      foto: 'https://images.example/community.jpg',
    });
    expect(fotoDaResposta).toBe('https://images.example/community.jpg');
  });
});
