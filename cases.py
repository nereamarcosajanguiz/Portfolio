# The image indices refer to each project's ordered, deduplicated Framer gallery.
cases=[
 dict(slug='aeropuerto-de-bilbao',key='airport',name=['Aeropuerto de Bilbao','Bilbao Airport'],cat=['Diseño de servicios / UX','Service design / UX'],year='2026',team=False,tools='NX · KeyShot · Vizcom · InDesign · Illustrator',
 title=['Sistema modular de orientación aeroportuaria','A modular wayfinding system for an airport'],
 intro=['¿Cómo se orienta un pasajero si el camino a su puerta de embarque cambia cada semana? Mi Trabajo de Fin de Grado parte de la ampliación prevista del Aeropuerto de Bilbao, que duplicará el tamaño de la terminal. Diseñé un sistema de señalética y mobiliario que se puede reorganizar durante las obras y seguir utilizando después.',
 'How do you find your gate when the route changes every week? My final degree project explores the planned expansion of Bilbao Airport, which will double the size of the terminal. I designed a system of signs and furniture that can be rearranged during construction and kept in place afterwards.'],
 sections=[
 (['Entender la experiencia','Understanding the journey'],['Encuesté a 105 personas para entender dónde se perdían y qué información echaban en falta. Comparé sus respuestas con los recorridos que observé en la terminal y estudié cómo otros aeropuertos habían gestionado sus ampliaciones.',
 'I surveyed 105 people to find out where they lost their way and what information they needed. I compared their answers with the routes I observed in the terminal and studied how other airports had managed their expansions.'],[]),
 (['Diseñar el cambio','Designing for change'],['Combiné módulos de descanso, jardineras y señales móviles. Las ruedas permiten reubicar las piezas y las pantallas de tinta electrónica muestran información actualizada. Al cambiar la disposición del mobiliario, también cambia el recorrido que sugiere el espacio.',
 'I combined seating, planters and movable signs. The modules roll into new positions, while e-ink displays keep directions up to date. Rearranging the furniture also changes the path passengers naturally follow.'],[('solo',[2])]),
 (['Del concepto al espacio','From concept to terminal'],['Modelé el sistema en 3D y probé distintas configuraciones. Estas vistas comparan cómo se organizaría la terminal durante las obras y una vez terminada la ampliación.',
 'I modelled the system in 3D and tested different layouts. These views compare the terminal during construction with the proposed layout after expansion.'],[('wide',[3,4,5,6,7,8,9,10])]),
 (['Un sistema, múltiples elementos','One system, many parts'],['Cada pieza tiene una función propia. Un banco, una jardinera o una señal pueden funcionar por separado o combinarse para formar una zona de espera y marcar el recorrido.',
 'Each piece serves a purpose on its own. A bench, planter or sign can also join the others to create a waiting area and guide people through it.'],[('objects',list(range(11,21)))])]),
 dict(slug='rentify',key='rentify',name=['Rentify','Rentify'],cat=['Producto digital / UX/UI','Digital product / UX/UI'],year='2025',team=False,tools='Figma · Illustrator · Procreate',
 title=['Alquila una afición. Descubre una pasión.','Rent the gear. Find what you love.'],
 intro=['El reto académico era diseñar una aplicación en torno a las aficiones. Con Rentify quería responder a una duda muy concreta: ¿cómo probar algo nuevo sin tener que comprar todo el equipo antes de saber si te gusta?',
 'The brief was to design an app around hobbies. With Rentify, I wanted to answer a simple question: how can you try something new without buying all the equipment before you know you like it?'],
 sections=[
 (['Entender antes de diseñar','Understanding before designing'],['Entrevisté a personas de tres generaciones para entender qué les frenaba a la hora de probar una afición. Analicé cómo elegían el material, de cuánto tiempo disponían y a quién recurrían para aprender. Después comparé sus necesidades con lo que ofrecían otros servicios de alquiler.',
 'I interviewed people from three generations about what held them back from trying a new hobby. I looked at how they chose equipment, how much time they had and who they turned to for guidance. I then compared their needs with what existing rental services offered.'],[('research',[2,3,4,5])]),
 (['Del préstamo al aprendizaje','From renting to learning'],['Propuse un alquiler flexible, sin suscripciones obligatorias, con entrega a domicilio, tutoriales gratuitos y acceso a profesionales. Quien quiera seguir practicando puede ampliar el alquiler o comprar el material con descuento.',
 'I proposed flexible rentals without mandatory subscriptions, with home delivery, free tutorials and access to instructors. Users who want to keep practising can extend the rental or buy the equipment at a discount.'],[]),
 (['De la idea a la pantalla','From idea to interface'],['Organicé el prototipo en cuatro secciones: Inicio, Explorar, Pedidos y Mi perfil. Diseñé los flujos para buscar material, consultar recursos, reservar y gestionar cada alquiler.',
 'I organised the prototype into four sections: Home, Explore, Orders and My Profile. I designed the flows for finding equipment, browsing learning resources, booking and managing rentals.'],[('phones',[6,7,8,9,10])])]),
 dict(slug='casa-del-libro',key='casa-del-libro',name=['Casa del Libro','Casa del Libro'],cat=['Identidad visual / Servicios','Visual identity / Services'],year='2024',team=True,tools='Procreate · Illustrator · Vizcom · Figma',
 title=['Una nueva etapa para Casa del Libro','A new chapter for Casa del Libro'],
 intro=['En este proyecto de rebranding exploramos cómo podía cambiar la identidad de Casa del Libro para acompañar nuevas formas de leer, tanto en las librerías como en los canales digitales.',
 'In this rebranding project, we explored how Casa del Libro’s identity could reflect new ways of reading, both in bookshops and across digital channels.'],
 sections=[
 (['La lectura evoluciona','Reading habits are changing'],['Estudiamos la identidad visual de la marca, su posicionamiento y la experiencia de sus clientes. Al comparar la tienda física con la digital, vimos una oportunidad para convertir la librería en un lugar de encuentro y ofrecer otras formas de acceder a los libros.',
 'We studied the visual identity, brand positioning and customer experience. Comparing the physical shop with its digital counterpart revealed an opportunity to turn the bookshop into a meeting place and provide new ways to access books.'],[]),
 (['La nueva identidad visual','The new visual identity'],['Añadimos el artículo «La» al nombre para acercarlo a la forma de hablar de los lectores. La letra L se convirtió en el símbolo del nuevo logotipo. Mantuvimos el verde oscuro y el amarillo, y elegimos una tipografía que funcionara tanto en papel como en pantalla.',
 'We added “La” to the name to reflect how readers refer to the shop in conversation. The letter L became the central symbol of the new logo. We kept the dark green and yellow and chose type that works in print and on screen.'],[('compare',[3,2])]),
 (['Más allá de los libros','Beyond books'],['Propusimos cafeterías para leer y conversar dentro de las librerías, un servicio de alquiler de libros y una experiencia digital que conectara ambos servicios.',
 'We proposed in-store cafés for reading and conversation, a book rental service and a digital experience that would bring the two together.'],[('diptych',[4,5])]),
 (['Dar vida a la marca','Bringing the brand to life'],['Aplicamos la identidad a fachadas, cartelería, objetos y pantallas. El objetivo era que una persona reconociera la misma librería al pasar por delante de un escaparate y al abrir la aplicación.',
 'We applied the identity to shopfronts, posters, merchandise and screens. We wanted people to recognise the same bookshop when they walked past a window and when they opened the app.'],[('posters',[6,7,8,9,10])])]),
 dict(slug='sonora',key='sonora',name=['Sonora','Sonora'],cat=['Producto / Inclusión','Product design / Inclusion'],year='2024',team=True,tools='SolidWorks · KeyShot · Rhinoceros · 3D',
 title=['Diseñar para la inclusión','Designing for inclusion'],
 intro=['Junto con la asociación Ulertuz y Deusto Design, diseñamos un kit de juego para que los niños de 7 a 10 años que usan audífonos retroauriculares (BTE) puedan familiarizarse con ellos a través de sus propios juguetes.',
 'Together with Ulertuz and Deusto Design, we designed a play kit for children aged 7 to 10 who wear behind-the-ear (BTE) hearing aids. The kit lets children get to know their devices through their own toys.'],
 sections=[
 (['Observar para entender','Observing to understand'],['Estudiamos los componentes y el manejo de los audífonos BTE. En entrevistas con madres y profesionales de Ulertuz aparecieron dos dificultades: el miedo a dañar un dispositivo caro al practicar con él y la inseguridad de algunos niños al sentirse diferentes.',
 'We studied how BTE hearing aids are made and handled. Interviews with mothers and Ulertuz professionals revealed two barriers: the fear of damaging an expensive device while practising, and the unease some children felt about being different.'],[]),
 (['Jugar también es aprender','Learning through play'],['Creamos una réplica de juguete para practicar la colocación, el manejo y la limpieza. Poder ponérsela a un muñeco o a un peluche permitía a los niños verse representados y compartir el juego con sus amigos.',
 'We created a toy replica for practising how to fit, handle and clean a hearing aid. Attaching it to a doll or a teddy bear helped children see themselves in their toys and share the experience with friends.'],[('triptych',[2,3,4])]),
 (['Del concepto al prototipo','From concept to prototype'],['Modelamos las piezas del kit en 3D y las fabricamos mediante impresión 3D para explorar cómo encajaban entre sí y cómo se podían manipular durante el juego.',
 'We modelled and 3D-printed the parts of the kit to explore how they fitted together and how children could handle them during play.'],[('objects',[5,6,7,8,9])])]),
 dict(slug='mobiliario-infantil',key='mobiliario-infantil',name=['Mobiliario infantil','Children’s furniture'],cat=['Diseño industrial / Mobiliario','Industrial design / Furniture'],year='2023',team=True,tools='SolidWorks · KeyShot',
 title=['Aprender jugando con IKEA','Learning through play with IKEA'],
 intro=['En este proyecto académico en colaboración con IKEA exploramos cómo incorporar el tacto, el juego y el aprendizaje al mobiliario infantil. La idea de unir IKEA y Play-Doh fue una propuesta conceptual del equipo, no una colaboración comercial entre las marcas.',
 'In this academic project with IKEA, we explored how children’s furniture could incorporate touch, play and learning. The IKEA × Play-Doh pairing was our team’s concept, not a commercial partnership between the brands.'],
 sections=[
 (['Aprender a través del tacto','Learning through touch'],['Analizamos el diseño, la función y el montaje de los muebles infantiles de IKEA. Al estudiar cómo aprenden los niños al tocar y manipular distintos materiales, elegimos la plastilina como punto de partida.',
 'We examined the design, function and assembly of IKEA’s children’s furniture. Our research into how children learn by touching and manipulating materials led us to modelling clay.'],[]),
 (['Una mesa que crece contigo','A table that grows with you'],['Diseñamos una mesa con una superficie de juego intercambiable y una estantería para los botes de plastilina. Las placas con moldes de letras, números o animales se cambian mediante encastres. Un pack inicial y otros complementarios permiten ampliar el juego sin comprar otra mesa.',
 'We designed a table with a replaceable play surface and a shelf for the clay pots. Interlocking panels with letter, number or animal moulds can be swapped as children grow. A starter pack and themed add-ons expand play without replacing the table.'],[('solo',[4]),('research',[2,3])]),
 (['De la idea a la realidad','From idea to reality'],['Tras modelar las piezas y visualizar sus configuraciones, construimos una maqueta a escala con madera de 5 mm cortada a láser. La utilizamos para comprobar los encastres y el orden de montaje.',
 'After modelling the parts and visualising different arrangements, we built a scale model from 5 mm laser-cut wood. We used it to check the joints and the assembly sequence.'],[('objects',[5,6,7,8]),('diptych',[9,10])])])
]

# Captions follow the original image IDs, independently of display order.
captions={
 'rentify':{
  2:('User Persona', 'User Persona'),
  3:('Customer Journey Map', 'Customer Journey Map'),
  4:('Ecosystem Map', 'Ecosystem Map'),
  5:('Positive Practice Canvas', 'Positive Practice Canvas'),
 },
 'casa-del-libro':{
  3:('Logotipo original', 'Original logo'),
  2:('Nuestra propuesta de rediseño', 'Our proposed redesign'),
 },
 'airport':{
  11:('Módulo de mesa', 'Table module'),
  12:('Jardinera modular', 'Modular planter'),
  13:('Banco recto', 'Straight bench'),
  14:('Banco curvo', 'Curved bench'),
  15:('Banco de esquina', 'Corner bench'),
  16:('Pantalla de vuelos', 'Flight information display'),
  17:('Tótem móvil', 'Mobile sign'),
  18:('Señal de pared', 'Wall-mounted sign'),
  19:('Panel direccional', 'Directional panel'),
  20:('Señal suspendida', 'Overhead sign'),
 },
}
for first,es,en in [
 (3,'Recogida de equipajes','Baggage reclaim'),
 (5,'Vestíbulo principal','Main hall'),
 (7,'Mostradores de facturación','Check-in desks'),
 (9,'Puerta de embarque A12','Boarding gate A12'),
]:
 captions['airport'][first]=(es+' · Sin obras',en+' · No construction')
 captions['airport'][first+1]=(es+' · Durante las obras',en+' · During construction')

# Bilbao Airport degree project, survey appendix 8.2, pp. 161, 163 and 164.
# These percentages describe answers to three separate questions (n = 105).
airport_survey=[
 (43.8,'Se había perdido o desorientado alguna vez en un aeropuerto.',
       'Had lost their way at an airport at least once.'),
 (55.2,'Prefería menos señales, pero más claras, durante las obras.',
       'Preferred fewer, clearer signs during construction.'),
 (71.4,'Valoró muy positivamente que el propio espacio ayudara a orientarse.',
       'Rated the idea of using the space itself to guide passengers very highly.'),
]
takeaways={
 'airport':('Estos resultados me llevaron a probar cómo una fila de bancos o jardineras podía **guiar a los pasajeros sin añadir otro cartel**.',
            'These findings led me to test how a row of benches or planters could **guide passengers without adding another sign**.'),
 'rentify':('Entendí que **el precio no era la única barrera**: quienes querían probar una afición también necesitaban saber qué material elegir y cómo usarlo.',
            'I found that **cost was only part of the problem**. People trying a new hobby also needed help choosing the right equipment and learning how to use it.'),
}
