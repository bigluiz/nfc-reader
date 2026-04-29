import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  message = 'Clique no botão para ler NFC';

  async readNFC() {
    if ('NDEFReader' in window) {
      try {
        const ndef = new (window as any).NDEFReader();

        await ndef.scan();
        this.message = 'Aproxime uma tag NFC...';

        ndef.onreading = (event: any) => {
          const decoder = new TextDecoder();

          for (const record of event.message.records) {
            const text = decoder.decode(record.data);
            this.message = `Conteúdo lido: ${text}`;
          }
        };

      } catch (error) {
        this.message = 'Erro ao ler NFC';
        console.error(error);
      }
    } else {
      this.message = 'NFC não suportado neste dispositivo';
    }
  }
}