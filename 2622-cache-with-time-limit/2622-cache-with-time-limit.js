var TimeLimitedCache = function() {
    this.cache = new Map();
};

/**
 * @param {number} key
 * @param {number} value
 * @param {number} duration
 * @return {boolean}
 */
TimeLimitedCache.prototype.set = function(key, value, duration) {
    const currentTime = Date.now();

    const exists = this.cache.has(key) &&
                   this.cache.get(key).expiry > currentTime;

    this.cache.set(key, {
        value: value,
        expiry: currentTime + duration
    });

    return exists;
};

/**
 * @param {number} key
 * @return {number}
 */
TimeLimitedCache.prototype.get = function(key) {
    if (!this.cache.has(key)) {
        return -1;
    }

    const data = this.cache.get(key);

    if (Date.now() >= data.expiry) {
        this.cache.delete(key);
        return -1;
    }

    return data.value;
};

/**
 * @return {number}
 */
TimeLimitedCache.prototype.count = function() {
    let total = 0;
    const currentTime = Date.now();

    for (const [key, data] of this.cache) {
        if (data.expiry > currentTime) {
            total++;
        } else {
            this.cache.delete(key);
        }
    }

    return total;
};