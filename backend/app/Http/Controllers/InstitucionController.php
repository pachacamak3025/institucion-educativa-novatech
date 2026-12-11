<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class InstitucionController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([

            'inicio' => [
                'nombre' => 'Instituto Superior Tecnológico NovaTech',
                'eslogan' => 'Innovación y conocimiento para tu futuro',
                'descripcion' => 'Somos una institución educativa comprometida con la formación de profesionales capaces de enfrentar los desafíos del mundo actual.',
                'imagen' => '/imagenes/instituto.jpg'
            ],

            'institucional' => [
                'mision' => 'Formar profesionales competentes mediante una educación tecnológica de calidad, promoviendo la innovación y la responsabilidad social.',

                'vision' => 'Ser una institución reconocida por su excelencia académica y su contribución al desarrollo tecnológico del país.',

                'historia' => 'NovaTech fue fundado en el año 2015 en Quito, Ecuador, con el propósito de brindar oportunidades de formación tecnológica a jóvenes y adultos.'
            ],

            'carreras' => [
                [
                    'id' => 1,
                    'nombre' => 'Desarrollo de Software',
                    'descripcion' => 'Aprende a desarrollar aplicaciones web, móviles y sistemas informáticos.',
                    'imagen' => '/imagenes/software.jpg'
                ],
                [
                    'id' => 2,
                    'nombre' => 'Administración de Empresas',
                    'descripcion' => 'Desarrolla habilidades de gestión empresarial, liderazgo y emprendimiento.',
                    'imagen' => '/imagenes/administracion.jpg'
                ],
                [
                    'id' => 3,
                    'nombre' => 'Diseño Gráfico',
                    'descripcion' => 'Desarrolla tu creatividad mediante herramientas de comunicación visual y diseño digital.',
                    'imagen' => '/imagenes/diseno.jpg'
                ],
                [
                    'id' => 4,
                    'nombre' => 'Redes y Telecomunicaciones',
                    'descripcion' => 'Aprende a implementar y administrar redes de comunicación e infraestructura tecnológica.',
                    'imagen' => '/imagenes/redes.jpg'
                ]
            ],

            'galeria' => [
                [
                    'titulo' => 'Instalaciones',
                    'imagen' => '/imagenes/campus.jpg'
                ],
                [
                    'titulo' => 'Laboratorios tecnológicos',
                    'imagen' => '/imagenes/laboratorio.jpg'
                ],
                [
                    'titulo' => 'Biblioteca',
                    'imagen' => '/imagenes/biblioteca.jpg'
                ],
                [
                    'titulo' => 'Comunidad estudiantil',
                    'imagen' => '/imagenes/estudiantes.jpg'
                ]
            ],

            'contacto' => [
                'direccion' => 'Quito, Ecuador',
                'correo' => 'info@novatech.example',
                'telefono' => 'No disponible (proyecto académico)',
                'horario' => 'Lunes a viernes de 08:00 a 17:00'
            ]

        ]);
    }
}