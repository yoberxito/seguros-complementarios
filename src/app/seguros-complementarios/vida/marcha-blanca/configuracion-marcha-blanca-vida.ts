/**
 * Bandera temporal PROPIA del modulo +Vida.
 * No modifica environment.*, SOMOS ni la validacion de tokens de otro equipo.
 * Cambiar esta constante exige recompilar y redesplegar Angular.
 */
export const MARCHA_BLANCA_VIDA: Readonly<{
  restringirSedeCentral: boolean;
codigosRedPermitidos: readonly string[];
}> = {
  restringirSedeCentral: true,
codigosRedPermitidos: ['100', '200']
};

export const AVISO_MARCHA_BLANCA_RED =
  'Actualmente, el servicio de afiliación digital al Seguro +Vida se encuentra habilitado ' +
  'para los trabajadores de Sede Central de EsSalud, en el marco de su implementación progresiva a nivel nacional.\n\n' +
  'Agradecemos su interés y comprensión durante esta etapa.\n\n' +
  'Si desea afiliarse al Seguro +Vida, comuníquese con la Oficina de Recursos Humanos de su dependencia, ' +
  'a fin de que esta canalice su solicitud ante las instancias correspondientes.'

/** Control de navegacion/UI, NO autorizacion de endpoints backend. */
export function redAdmitidaEnVida(
  codigoRed: string | null | undefined
): boolean {
  return !MARCHA_BLANCA_VIDA.restringirSedeCentral ||
    MARCHA_BLANCA_VIDA.codigosRedPermitidos.includes(
      (codigoRed ?? '').trim()
    );
}
