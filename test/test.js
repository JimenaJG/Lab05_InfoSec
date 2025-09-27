var val = require('../libs/unalib');
var chai = require('chai');
var assert = chai.assert; // Usamos assert de Chai

describe('unalib', function () {

  describe('funcion is_valid_phone', function () {

    it('deberia devolver true para 8297-8547', function () {
      assert.equal(val.is_valid_phone('8297-8547'), true);
    });

    it('deberia devolver false para 8297p-8547', function () {
      assert.equal(val.is_valid_phone('8297p-8547'), false);
    });

  });

  describe('funcion is_valid_url_image', function () {

    it('deberia devolver true para http://image.com/image.jpg', function () {
      assert.equal(val.is_valid_url_image('http://image.com/image.jpg'), true);
    });

    it('deberia devolver true para http://image.com/image.gif', function () {
      assert.equal(val.is_valid_url_image('http://image.com/image.gif'), true);
    });

    it('deberia devolver false para http://image.com/image.txt', function () {
      assert.equal(val.is_valid_url_image('http://image.com/image.txt'), false);
    });

    it('deberia devolver false para una URL sin extensión de imagen', function () {
      assert.equal(val.is_valid_url_image('http://image.com/image'), false);
    });

  });

  describe('funcion is_valid_yt_video', function () {

    it('deberia devolver true para https://www.youtube.com/watch?v=qYwlqx-JLok', function () {
      assert.equal(val.is_valid_yt_video('https://www.youtube.com/watch?v=qYwlqx-JLok'), true);
    });

    it('deberia devolver false para una URL no válida de video', function () {
      assert.equal(val.is_valid_yt_video('http://example.com/video.mp4'), false);
    });

    it('deberia devolver false para https://youtube.com/notvalidvideo', function () {
      assert.equal(val.is_valid_yt_video('https://youtube.com/notvalidvideo'), false);
    });

  });

  var val = require('../libs/unalib');
var chai = require('chai');
var assert = chai.assert;

describe('Prevención de inyección de scripts', function () {

  it('debería prevenir inyección de scripts en el mensaje', function () {
    var mensaje = '<script>alert("Malicioso");</script> Este es un mensaje seguro.';
    var mensajeSanitizado = val.sanitizeMessage(mensaje);
    // Asegurarse de que el script haya sido eliminado
    assert.notInclude(mensajeSanitizado, '<script>');
    assert.include(mensajeSanitizado, 'Este es un mensaje seguro.');
  });

  it('debería prevenir inyección de imágenes maliciosas', function () {
    var mensaje = '<img src="javascript:alert(\'XSS\');">';
    var mensajeSanitizado = val.sanitizeMessage(mensaje);
    // Asegurarse de que la inyección no sea permitida
    assert.notInclude(mensajeSanitizado, 'javascript:');
  });

  it('debería permitir etiquetas de imagen válidas y prevenir otras', function () {
    var mensaje = '<img src="https://kokohai.com/wp-content/uploads/2020/09/maxresdefault-3.jpg"> <img src="javascript:alert(\'XSS\');">';
    var mensajeSanitizado = val.sanitizeMessage(mensaje);
    // Permitir la URL válida
    assert.include(mensajeSanitizado, 'https://kokohai.com/wp-content/uploads/2020/09/maxresdefault-3.jpg');
    // Bloquear la URL maliciosa
    assert.notInclude(mensajeSanitizado, 'javascript:');
  });
});

});
