// Contenido de la encuesta Termika. Lo usan el formulario (index.html) y el panel (dashboard.html).
// Tipos: welcome, story, single, multi, text, select, scale, yesno, contact, end.
window.TERMIKA = {
  screens: [
    {
      id: 'welcome', type: 'welcome',
      title: 'Esta encuesta es parte de una investigación académica sobre residuos en la industria láctea del sur de Chile.',
      body: 'Basta con tu experiencia cotidiana; el tema se explica a medida que avanzas. Dura menos de 7 minutos y es completamente anónima.',
      button: 'Comenzar',
    },

    // Perfil
    { id: 'p_genero', type: 'single', group: 'perfil', short: 'Género', title: '¿Con cuál género te identificas?',
      options: ['Mujer', 'Hombre', 'Prefiero describirlo de otra manera', 'Prefiero no responder'] },
    { id: 'p_edad', type: 'single', group: 'perfil', short: 'Edad', title: '¿Cuál es tu rango de edad?',
      options: ['Menos de 18 años', '18–24 años', '25–34 años', '35–44 años', '45–54 años', '55–64 años', '65 años o más', 'Prefiero no responder'] },
    { id: 'p_comuna', type: 'text', group: 'perfil', short: 'Comuna', title: '¿En qué comuna resides?', placeholder: 'Escribe tu comuna', optional: true },
    { id: 'p_educ', type: 'single', group: 'perfil', short: 'Nivel educacional', title: '¿Cuál es tu nivel educacional más alto alcanzado?', required: true,
      options: ['Educación básica', 'Educación media', 'Técnico profesional', 'Universitaria incompleta', 'Universitaria completa', 'Postgrado', 'Prefiero no responder'] },
    { id: 'p_ocup', type: 'select', group: 'perfil', short: 'Ocupación', title: '¿Cuál es tu ocupación actual?', required: true,
      options: ['Estudiante', 'Trabajo dependiente', 'Trabajo independiente', 'Dueño/a de negocio', 'Dueño/a o trabajador/a del rubro agropecuario', 'Dueño/a o trabajador/a de la industria alimentaria', 'Dueño/a de casa', 'Jubilado/a', 'Desempleado/a', 'Otra', 'Prefiero no responder'] },

    // Consumo
    { id: 'q2', type: 'single', title: '¿Consumes productos lácteos habitualmente? (leche, queso, yogur, mantequilla, etc.)', required: true,
      options: ['Sí, todos los días', 'Varias veces a la semana', 'Ocasionalmente', 'No consumo lácteos'] },
    { id: 'q3', type: 'single', title: '¿Sabes de dónde provienen los lácteos que consumes?', required: true,
      options: ['Sí, conozco la marca', 'Solo que son chilenos', 'Nunca lo había pensado'] },
    { id: 'q4', type: 'single', title: '¿Alguna vez te has preguntado cómo se producen antes de llegar al supermercado?', required: true,
      options: ['Sí, me lo he preguntado', 'Nunca me lo he preguntado'] },
    { id: 'q5', type: 'single', title: '¿Crees que producir alimentos industrialmente tiene algún impacto ambiental?', required: true,
      options: ['Sí, bastante', 'Algo, depende del proceso', 'No creo', 'No lo había pensado'] },

    { id: 's1', type: 'story', label: 'El sur de Chile',
      title: 'Para entender de dónde viene ese impacto, hay que ir al lugar donde se produce la mayor parte de los lácteos que consumes.' },

    { id: 'q6', type: 'single', title: '¿Has visitado o vivido en el sur de Chile?',
      options: ['Sí, vivo en el sur de Chile', 'Sí, lo he visitado', 'No lo conozco'] },
    { id: 'q7', type: 'multi', title: '¿Lo asocias con algún tipo de actividad productiva?', hint: 'Puedes marcar más de una.', required: true,
      options: ['Ganadería', 'Agricultura', 'Forestal', 'Pesquera', 'No lo asocio con la industria'] },
    { id: 'q8', type: 'single', title: '¿Sabías que las regiones de Los Ríos y Los Lagos concentran cerca del 84 % de la leche que recibe la industria láctea del país?',
      note: 'Fuente: ODEPA, 2025.', required: true,
      options: ['Sí, lo sabía', 'No lo sabía'] },

    { id: 's2', type: 'story', label: 'La planta láctea',
      title: 'Dentro de una planta láctea, la leche pasa por distintas etapas antes de convertirse en el producto que llega a tu mesa.' },

    { id: 'q9', type: 'single', title: '¿Tenías idea de que procesar leche industrialmente consume grandes cantidades de energía y agua?', required: true,
      options: ['Sí, me lo imaginaba', 'No lo sabía'] },
    { id: 'q10', type: 'single', title: '¿Sabías que ese proceso genera un residuo líquido masivo llamado suero de leche?', required: true,
      options: ['Sí', 'No'] },
    { id: 'q11', type: 'text', long: true, title: '¿Qué crees que pasa con el suero de leche una vez generado en la planta?', placeholder: 'Escribe lo que crees', required: true },

    { id: 's3', type: 'story', label: 'El suero de leche', bigAfter: true,
      title: 'Al hacer queso, la leche se separa en dos: queso y suero.',
      body: 'El suero es el líquido que sobra. Contiene proteínas y azúcares de la leche, por lo que es un alimento.',
      big: '9 L', bigUnit: 'de suero por cada kilo de queso',
      after: 'Si el suero se aprovecha, sigue siendo alimento. Si se descarta, pasa a ser residuo.',
      note: 'Estimación: entre 8 y 9 litros por kilo de queso (ICYTAL-UACh, 2023).' },

    { id: 's3b', type: 'story', label: 'El suero como residuo', bigAfter: true,
      title: 'Un litro de suero contamina al menos 160 veces más que un litro de aguas servidas.',
      body: 'Para degradar el suero, los microorganismos del agua consumen oxígeno. Esa demanda de oxígeno (DBO₅) indica cuánto contamina un líquido: mientras más alta, más oxígeno le quita a ríos y lagos.',
      bars: { title: 'Demanda de oxígeno (DBO₅) del efluente, en miligramos por litro', rows: [
        { label: 'Límite general para descargar a un río', value: 35, text: '35', tone: 'ref' },
        { label: 'Aguas servidas domésticas', value: 250, text: '250', tone: 'ref' },
        { label: 'Industria de frutas y hortalizas', value: 4000, text: 'cerca de 4.000', tone: 'ref' },
        { label: 'Industrias queseras', value: 6000, text: 'cerca de 6.000', tone: 'ref' },
        { label: 'Mataderos', value: 4000, text: '1.100 a 7.000', tone: 'ref' },
        { label: 'Suero de leche', value: 45000, text: '40.000 a 50.000', tone: 'hot' } ], max: 50000 },
      note: 'Cálculo: 40.000 (mínimo del suero) ÷ 250 (aguas servidas domésticas) = 160. Fuentes: CONAMA Región Metropolitana, guías para el control y prevención de la contaminación industrial: productos lácteos, procesadora de carne y frutas y hortalizas (2001); D.S. 609/1998 (MOP), Tabla 2; D.S. 90/2000 (SEGPRES), Tabla 1.' },

    { id: 'q12', type: 'single', title: '¿Sabías que el suero de leche contiene proteínas y se usa como ingrediente de otros alimentos?', required: true,
      options: ['Sí, lo sabía', 'No lo sabía'] },
    { id: 'q13', type: 'single', title: 'Por cada kilo de queso quedan alrededor de 9 litros de suero. ¿Cuánto suero crees que genera Chile en un año?', required: true,
      ref: 'Más de 1.000 millones de litros',
      options: ['Hasta 100 millones de litros', 'Entre 100 y 500 millones de litros', 'Entre 500 y 1.000 millones de litros', 'Más de 1.000 millones de litros'] },
    { id: 'q14', type: 'single', title: 'De todo el suero que genera Chile en un año, ¿qué parte crees que tiene un registro público de adónde fue?', hint: 'Un registro público indica, por ejemplo, cuántos litros se transformaron en suero en polvo, se entregaron a otra empresa o se eliminaron.', required: true,
      ref: 'Menos de 50 %',
      options: ['Más de 90 %', 'Entre 70 % y 90 %', 'Entre 50 % y 70 %', 'Menos de 50 %'] },
    { id: 'q15', type: 'single', title: '¿Crees que existe un registro público que informe cuánto suero genera cada planta y adónde va?', required: true,
      options: ['Sí', 'No', 'No sé'] },

    { id: 's4', type: 'story', label: 'La cifra', bigAfter: true,
      title: 'En 2025, Chile produjo 113,6 millones de kilos de queso.',
      body: 'Con 9 litros de suero por kilo, equivalen a unos 1.022 millones de litros de suero. De ellos, 504 millones se secaron para hacer suero en polvo, y ese destino quedó registrado.',
      big: '518 millones', bigUnit: 'de litros, como mínimo, sin registro público de adónde fueron (50,7 %)',
      after: 'Los datos públicos dejan sin respuesta si esos litros se aprovecharon o se eliminaron.',
      drops: { ok: 5, lost: 5, okLabel: 'Con registro: 504 millones de litros', lostLabel: 'Sin registro público: al menos 518 millones de litros' },
      note: 'Cifra mínima, porque los quesillos quedaron fuera del cálculo. Fuente: ODEPA 2025. Cálculo propio con 9 L de suero por kilo de queso y 22 L por kilo de suero en polvo.' },

    { id: 'q16', type: 'single', title: 'Al conocer esta cifra, ¿cómo te sientes?', required: true,
      options: ['Me sorprende mucho', 'Me sorprende algo', 'Es lo que esperaba', 'Esperaba una cifra mayor'] },
    { id: 'q17', type: 'scale', title: '¿Qué tan útil sería conocer cuánto suero genera cada planta y adónde va?', required: true,
      scale: { min: 1, max: 5, left: 'Poco útil', right: 'Muy útil' } },
    { id: 'q18', type: 'multi', title: '¿Para quiénes crees que sería más útil ese registro?', hint: 'Puedes marcar más de una.', required: true,
      options: ['Plantas lácteas', 'Autoridades y fiscalizadores', 'Comunidades cercanas a las plantas', 'Investigadores y estudiantes', 'Consumidores', 'Otro'] },
    { id: 'q19', type: 'single', title: '¿Quién crees que debería llevar ese registro y publicarlo?', required: true,
      options: ['Las propias plantas', 'El Estado', 'Organizaciones del sector lácteo', 'Universidades', 'Otro'] },
    { id: 'q20', type: 'scale', title: '¿Qué tan prioritario te parece contar con un registro público del suero de leche?', required: true,
      scale: { min: 1, max: 5, left: 'Poco prioritario', right: 'Muy prioritario' } },

    { id: 'q21', type: 'single', title: '¿Crees que la industria láctea del sur de Chile podría operar de forma más eficiente y sustentable?',
      options: ['Sí, definitivamente', 'Probablemente', 'No creo'] },
    { id: 'q22', type: 'text', long: true, title: '¿Conoces alguna empresa, planta o persona vinculada a la industria láctea del sur de Chile que pueda aportar a esta investigación?',
      hint: 'Opcional. Basta con el nombre de la empresa, planta o rubro.', placeholder: 'Escribe aquí', optional: true },
    { id: 'q23', type: 'yesno', title: '¿Estarías dispuesto/a a participar en futuras entrevistas o instancias de investigación sobre este tema?', required: true,
      options: ['Sí', 'No'] },
    { id: 'contact', type: 'contact', title: 'Si deseas, deja un correo para coordinar una entrevista.',
      hint: 'Opcional. Se guarda aparte de tus respuestas, que siguen siendo anónimas.', placeholder: 'correo@ejemplo.cl' },

    { id: 'end', type: 'end', title: 'Gracias por tu tiempo.', body: 'Tus respuestas quedaron registradas de forma anónima y ayudan a hacer visible lo que ocurre con el suero de leche.' },
  ],
};
