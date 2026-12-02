// historia-data.js - Banco de datos con información histórica e imágenes reales de Wikimedia Commons

const contenidoHistorico = {
    rompecabezas: {
        1: {
            titulo: "El Grito de Dolores (1810)",
            imagen: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Miguel_Hidalgo_y_Costilla.jpg",
            descripcion: "La madrugada del 16 de septiembre de 1810, el cura Miguel Hidalgo y Costilla hizo sonar la campana de la parroquia de Dolores y convocó al pueblo a levantarse en armas contra el gobierno virreinal, dando inicio al movimiento de Independencia de México."
        },
        2: {
            titulo: "La Constitución de 1824",
            imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Acta_constitutiva_de_la_Federaci%C3%B3n_Mexicana.jpg/600px-Acta_constitutiva_de_la_Federaci%C3%B3n_Mexicana.jpg",
            descripcion: "Tras la caída del Primer Imperio Mexicano, se promulgó el 4 de octubre de 1824 la primera Constitución Federal de los Estados Unidos Mexicanos, estableciendo una república representativa, popular y federal."
        },
        3: {
            titulo: "Consumación de la Independencia (1821)",
            imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Entrada_del_Ej%C3%A9rcito_Trigarante.jpg/800px-Entrada_del_Ej%C3%A9rcito_Trigarante.jpg",
            descripcion: "El 27 de septiembre de 1821, el Ejército Trigarante al mando de Agustín de Iturbide y Vicente Guerrero entró triunfal a la Ciudad de México, consumando la independencia tras 11 años de lucha."
        },
        4: {
            titulo: "México Moderno",
            imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Monumento_a_la_Independencia_CDMX.jpg/600px-Monumento_a_la_Independencia_CDMX.jpg",
            descripcion: "Con la promulgación de la Constitución de 1917 y la consolidación de las instituciones democráticas y culturales del siglo XX y XXI, México se transformó en la nación moderna de hoy."
        }
    },
    memorama: {
        1: [ // Parejas Nivel 1
            { nombre: "Miguel Hidalgo", img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Miguel_Hidalgo_y_Costilla.jpg" },
            { nombre: "José María Morelos", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Jose_Maria_Morelos_y_Pavon.jpg/400px-Jose_Maria_Morelos_y_Pavon.jpg" },
            { nombre: "Josefa Ortiz", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Josefa_Ortiz_de_Dom%C3%ADnguez_retratada_por_un_an%C3%B3nimo.jpg/400px-Josefa_Ortiz_de_Dom%C3%ADnguez_retratada_por_un_an%C3%B3nimo.jpg" },
            { nombre: "Ignacio Allende", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Ignacio_Allende.jpg/400px-Ignacio_Allende.jpg" }
        ],
        2: [ // Parejas Nivel 2
            { nombre: "Guadalupe Victoria", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Guadalupe_Victoria.jpg/400px-Guadalupe_Victoria.jpg" },
            { nombre: "Vicente Guerrero", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Vicente_Guerrero.jpg/400px-Vicente_Guerrero.jpg" },
            { nombre: "Constitución 1824", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Acta_constitutiva_de_la_Federaci%C3%B3n_Mexicana.jpg/400px-Acta_constitutiva_de_la_Federaci%C3%B3n_Mexicana.jpg" },
            { nombre: "Escudo Nacional", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Coat_of_arms_of_Mexico.svg/500px-Coat_of_arms_of_Mexico.svg.png" },
            { nombre: "Congreso 1824", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Primer_Congreso_Constituyente_de_M%C3%A9xico.jpg/500px-Primer_Congreso_Constituyente_de_M%C3%A9xico.jpg" },
            { nombre: "Palacio Nacional", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Palacio_Nacional_CDMX.jpg/500px-Palacio_Nacional_CDMX.jpg" }
        ],
        3: [ // Parejas Nivel 3
            { nombre: "Agustín de Iturbide", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Agustin_de_Iturbide.jpg/400px-Agustin_de_Iturbide.jpg" },
            { nombre: "Ejército Trigarante", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Entrada_del_Ej%C3%A9rcito_Trigarante.jpg/500px-Entrada_del_Ej%C3%A9rcito_Trigarante.jpg" },
            { nombre: "Plan de Iguala", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Plan_de_Iguala_documento.jpg/400px-Plan_de_Iguala_documento.jpg" },
            { nombre: "Abrazo de Acatempan", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Abrazo_de_Acatempan.jpg/500px-Abrazo_de_Acatempan.jpg" },
            { nombre: "Bandera Trigarante", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Bandera_del_Ej%C3%A9rcito_Trigarante.svg/500px-Bandera_del_Ej%C3%A9rcito_Trigarante.svg.png" },
            { nombre: "Tratados de Córdoba", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Juan_O%27Donoj%C3%BA.jpg/400px-Juan_O%27Donoj%C3%BA.jpg" },
            { nombre: "Campana de Dolores", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Campana_de_Dolores_en_Palacio_Nacional.jpg/400px-Campana_de_Dolores_en_Palacio_Nacional.jpg" },
            { nombre: "Acta de Independencia", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Acta_de_Independencia_del_Imperio_Mexicano.jpg/400px-Acta_de_Independencia_del_Imperio_Mexicano.jpg" }
        ],
        4: [ // Parejas Nivel 4
            { nombre: "Ángel de la Indep.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Monumento_a_la_Independencia_CDMX.jpg/400px-Monumento_a_la_Independencia_CDMX.jpg" },
            { nombre: "Bellas Artes", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Palacio_de_Bellas_Artes_abril_2019.jpg/500px-Palacio_de_Bellas_Artes_abril_2019.jpg" },
            { nombre: "Castillo Chapultepec", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Castillo_de_Chapultepec_fachada.jpg/500px-Castillo_de_Chapultepec_fachada.jpg" },
            { nombre: "Bandera de México", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Flag_of_Mexico.svg/500px-Flag_of_Mexico.svg.png" },
            { nombre: "Venustiano Carranza", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Venustiano_Carranza_portrait.jpg/400px-Venustiano_Carranza_portrait.jpg" },
            { nombre: "Francisco I. Madero", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Francisco_I_Madero.jpg/400px-Francisco_I_Madero.jpg" },
            { nombre: "Emiliano Zapata", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Emiliano_Zapata_portrait.jpg/400px-Emiliano_Zapata_portrait.jpg" },
            { nombre: "Lázaro Cárdenas", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/L%C3%A1zaro_C%C3%A1rdenas.jpg/400px-L%C3%A1zaro_C%C3%A1rdenas.jpg" },
            { nombre: "Piedra del Sol", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Monolito_del_Sol.jpg/400px-Monolito_del_Sol.jpg" },
            { nombre: "Zócalo CDMX", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Zocalo_CDMX.jpg/500px-Zocalo_CDMX.jpg" }
        ]
    }
};