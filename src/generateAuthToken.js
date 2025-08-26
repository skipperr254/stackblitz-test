const apiKey = import.meta.env.VITE_API_KEY;
const secretKey = import.meta.env.VITE_SECRET_KEY;

//Get Uri Path
function getUriPath(request) {
  var splitUrl = request.url.split('?')[0].split('/');
  let uri = '';
  for (let i = 1; i < splitUrl.length; i++) {
    uri += '/' + splitUrl[i];
  }
  return uri;
}

//Generate authorization string
export default function generateAuthorizationString() {
  var randomVar = '123456789';
  var randomKey = new Date().getTime() + randomVar;
  var uri_path = getUriPath(request);
  var payload = _.isEmpty(request.data) ? uri_path : uri_path + request.data;
  var dataToEncrypt = randomKey + payload;
  var encryptedData = CryptoJS.HmacSHA256(dataToEncrypt, secretKey);

  var authorizationString =
    'apiKey:' +
    apiKey +
    '&randomKey:' +
    randomKey +
    '&signature:' +
    encryptedData;
  var base64EncodedAuthorization = CryptoJS.enc.Base64.stringify(
    CryptoJS.enc.Utf8.parse(authorizationString)
  );
  return 'IYZWSv2 ' + base64EncodedAuthorization;
}
var authorization = generateAuthorizationString();
