/***********************************************************************
 * Programa: Dibujo básico en Canvas usando JavaScript
 * Autor: Martin Arturo
 * Fecha: 16 de febrero del 2026
 *
 * Descripción:
 * Este programa ajusta dinámicamente el tamaño del canvas al 50% de
 * la ventana del navegador, pinta un fondo gris claro para visualizar
 * el área de dibujo y renderiza un rectángulo azul.
 *
 * Objetivo:
 * Comprender cómo dimensionar un canvas, aplicar un fondo visual
 * y dibujar gráficos básicos en 2D.
 ***********************************************************************/


// -------------------------------------------------------------
// Obtiene el elemento <canvas> del documento HTML.
// -------------------------------------------------------------
var canvas = document.getElementById("Lienzo");


// -------------------------------------------------------------
// Ajusta el tamaño del canvas al 50% de la pantalla.
// -------------------------------------------------------------
canvas.width  = window.innerWidth * 0.5;
canvas.height = window.innerHeight * 0.5;


// -------------------------------------------------------------
// Obtiene el contexto de renderizado 2D.
// -------------------------------------------------------------
var ctx = canvas.getContext("2d");


// -------------------------------------------------------------
// Dibuja el fondo gris claro del canvas.
// Esto permite visualizar claramente el área del lienzo.
// -------------------------------------------------------------
ctx.fillStyle = "#e60e0e"; // gris claro
ctx.fillRect(0, 0, canvas.width, canvas.height);


// -------------------------------------------------------------
// Define color del rectángulo principal.
// -------------------------------------------------------------
ctx.fillStyle = "blue";


// -------------------------------------------------------------
// Dibuja un rectángulo proporcional al tamaño del canvas.
// -------------------------------------------------------------
ctx.fillRect(
    canvas.width * 0.1,
    canvas.height * 0.1,
    canvas.width * 0.6,
    canvas.height * 0.6
);
