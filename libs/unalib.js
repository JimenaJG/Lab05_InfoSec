// Requiere las dependencias
var validator = require('validator');
var sanitizeHtml = require('sanitize-html');

module.exports = {
  // Logica que valida si un telefono esta correcto...
  is_valid_phone: function (phone) {
    var isValid = false;
    var re = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/i;

    try {
      isValid = re.test(phone);
    } catch (e) {
      console.log(e);
    } finally {
      return isValid;
    }
  },

  // Validar si la URL es una imagen
  is_valid_url_image: function (url) {
    var isValid = false;
    var re = /(http(s?):)([/|.|\w|\s|-])*\.(?:jpg|gif|png|jpeg|bmp)/i;

    try {
      isValid = re.test(url);
    } catch (e) {
      console.log(e);
    } finally {
      return isValid;
    }
  },

  // Validar si la URL es un video de YouTube
  is_valid_yt_video: function (url) {
    var isValid = false;
    var re = /^(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})?$/i;

    try {
      isValid = re.test(url);
    } catch (e) {
      console.log(e);
    } finally {
      return isValid;
    }
  },

  // Extraer el ID de un video de YouTube
  getYTVideoId: function (url) {
    return url.match(/(?:https?:\/{2})?(?:w{3}\.)?youtu(?:be)?\.(?:com|be)(?:\/watch\?v=|\/)([^\s&]+)/)[1];
  },

  // Obtener el código embed de YouTube
  getEmbeddedCode: function (url) {
    var id = this.getYTVideoId(url);
    var code = '<iframe width="560" height="315" src="https://www.youtube.com/embed/' + id + '" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    return code;
  },

  // Generar etiqueta de imagen
  getImageTag: function (url) {
    var tag = '<img src="' + url + '" style="max-height: 400px;max-width: 400px;">';
    return tag;
  },

  // Sanitizar mensajes para prevenir XSS
  sanitizeMessage: function (msg) {
    return sanitizeHtml(msg, {
      allowedTags: ['b', 'i', 'em', 'strong', 'a', 'img', 'iframe', 'br'],
      allowedAttributes: {
        '*': ['href', 'src', 'alt', 'title'],
      },
    });
  },

  // Validar mensaje y reemplazar las URLs válidas
  validateMessage: function (msg) {
    // Handle invalid input
    if (!msg || typeof msg !== 'string') {
      return JSON.stringify({ mensaje: '' });
    }

    try {
      var obj = JSON.parse(msg);
      
      // Sanitizamos el mensaje para eliminar cualquier código malicioso
      obj.mensaje = this.sanitizeMessage(obj.mensaje);

      // Validamos si es una imagen
      if (this.is_valid_url_image(obj.mensaje)) {
        console.log("Es una imagen!");
        obj.mensaje = this.getImageTag(obj.mensaje);
      }
      // Validamos si es un video de YouTube
      else if (this.is_valid_yt_video(obj.mensaje)) {
        console.log("Es un video!");
        obj.mensaje = this.getEmbeddedCode(obj.mensaje);
      } else {
        console.log("Es un texto!");
      }

      return JSON.stringify(obj);
    } catch (e) {
      console.log('Error processing message:', e);
      return JSON.stringify({ mensaje: msg }); // Return original message on error
    }
  }
};
