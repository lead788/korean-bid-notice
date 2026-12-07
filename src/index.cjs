'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	analyzeBidNotice: { path: "/rest/bid_notice", method: "POST" },
	analyzeBidAward: { path: "/rest/bid_award", method: "POST" },
};

/** 입찰 기회 분석 */
function analyzeBidNotice(input, options) {
	return request(OPS.analyzeBidNotice, input, options);
}

/** 낙찰 경쟁 분석 */
function analyzeBidAward(input, options) {
	return request(OPS.analyzeBidAward, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		analyzeBidNotice: bind(analyzeBidNotice),
		analyzeBidAward: bind(analyzeBidAward),
	};
}

module.exports = analyzeBidNotice;
module.exports.default = analyzeBidNotice;
Object.assign(module.exports, { analyzeBidNotice, analyzeBidAward, createClient, ApickError });
