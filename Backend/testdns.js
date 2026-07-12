const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.hawk08.bznqrfc.mongodb.net",
  (err, records) => {
    if (err) {
      console.error(err);
    } else {
      console.log(records);
    }
  }
);