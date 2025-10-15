import { Injectable, LoggerService } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AppLogger implements LoggerService {
        private logStream: fs.WriteStream;

        constructor() {
                // Obtiene la fecha actual para el nombre del archivo de log
                const timestamp = new Date().toISOString().split('T')[0];
                const logDir = path.join(process.cwd(), 'logs');

                // Crea el directorio de logs si no existe
                if (!fs.existsSync(logDir)) {
                        fs.mkdirSync(logDir, { recursive: true });
                }

                // Define el archivo de log con la fecha actual
                const logFile = path.join(logDir, `logs-${timestamp}.log`);
                this.logStream = fs.createWriteStream(logFile, { flags: 'a' });
        }

        // Métodos para cada nivel de log
        log(message: string) {
                this.write('LOG', message);
        }

        error(message: string, trace?: string) {
                this.write('ERROR', message, trace);
        }

        warn(message: string) {
                this.write('WARN', message);
        }

        debug(message: string) {
                this.write('DEBUG', message);
        }

        verbose(message: string) {
                this.write('VERBOSE', message);
        }

        // Método privado para escribir en el archivo de log
        private write(level: string, message: string, trace?: string) {
                const log = `[${new Date().toISOString()}] [${level}] ${message}${
                        trace ? '\n' + trace : ''
                }\n`;

                this.logStream.write(log);
                // También imprime el log en consola
                console.log(log.trim());
        }

        // Cierra el stream de log al destruir el módulo
        onModuleDestroy() {
                if (this.logStream) {
                        this.logStream.end();
                }
        }
}