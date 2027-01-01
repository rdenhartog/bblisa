(function () {
  var script = document.currentScript;
  if (!script) return;

  var dataUrl = new URL('../data/reviews.json', script.src).href;
  var monthNames = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

  function formatCount(value) {
    return Number(value).toLocaleString('nl-NL');
  }

  function formatRating(value) {
    return Number(value).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  function formatUpdated(ym) {
    var parts = String(ym || '').split('-');
    var year = parts[0];
    var month = monthNames[Number(parts[1]) - 1];
    return month ? month + ' ' + year : String(ym || '');
  }

  fetch(dataUrl, { cache: 'no-cache' })
    .then(function (response) {
      if (!response.ok) throw new Error('reviews.json: ' + response.status);
      return response.json();
    })
    .then(function (data) {
      var bb = data.platforms.bedandbreakfast;
      var booking = data.platforms.booking;
      var airbnb = data.platforms.airbnb;

      var airbnbCount = airbnb.listings.reduce(function (sum, listing) { return sum + listing.count; }, 0);
      var airbnbRating = airbnb.listings.reduce(function (sum, listing) { return sum + listing.rating * listing.count; }, 0) / airbnbCount;
      var totalCount = bb.count + booking.count + airbnbCount;
      var headline = formatRating(data.headlineRating);

      var values = {
        'headline-rating': headline,
        'bb-rating': formatRating(bb.rating),
        'booking-rating': formatRating(booking.rating),
        'airbnb-rating': formatRating(airbnbRating),
        'bb-count': formatCount(bb.count),
        'booking-count': formatCount(booking.count),
        'airbnb-count': formatCount(airbnbCount),
        'total-count': formatCount(totalCount),
        'total-label': formatCount(totalCount) + ' gastreviews totaal',
        'footer-rating': '★ ' + headline + ' · ' + formatCount(totalCount) + ' gastreviews totaal',
        'bb-count-hundreds': formatCount(Math.floor(bb.count / 100) * 100),
        'total-approx': formatCount(Math.floor(totalCount / 10) * 10),
        'bb-label': bb.label,
        'booking-label': booking.label,
        'airbnb-label': airbnb.label,
        'updated-text': formatUpdated(data.updated)
      };

      document.querySelectorAll('[data-review]').forEach(function (el) {
        var key = el.getAttribute('data-review');
        if (Object.prototype.hasOwnProperty.call(values, key)) {
          el.textContent = values[key];
        }
      });

      var ld = document.getElementById('reviews-jsonld');
      if (ld) {
        try {
          var ldData = JSON.parse(ld.textContent);
          var nodes = Array.isArray(ldData['@graph']) ? ldData['@graph'] : [ldData];
          var updated = false;
          nodes.forEach(function (node) {
            if (node && node.aggregateRating) {
              node.aggregateRating.ratingValue = String(data.headlineRating);
              node.aggregateRating.reviewCount = String(totalCount);
              updated = true;
            }
          });
          if (updated) ld.textContent = JSON.stringify(ldData);
        } catch (error) {
          /* JSON-LD in de HTML blijft ongewijzigd. */
        }
      }
    })
    .catch(function () {
      /* Statische fallbackwaarden in de HTML blijven staan. */
    });
})();
