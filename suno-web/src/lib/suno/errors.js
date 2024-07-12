"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnknownError = exports.ElevatedUsageError = exports.InsufficientCreditsError = exports.RatelimitError = exports.GenerateError = exports.FeedError = exports.SessionError = exports.SunoError = void 0;
var SunoError = /** @class */ (function (_super) {
    __extends(SunoError, _super);
    function SunoError(message, error) {
        var _this = _super.call(this, message) || this;
        _this.error = error;
        return _this;
    }
    return SunoError;
}(Error));
exports.SunoError = SunoError;
var SessionError = /** @class */ (function (_super) {
    __extends(SessionError, _super);
    function SessionError(message, data) {
        var _this = _super.call(this, message) || this;
        _this.data = data;
        return _this;
    }
    return SessionError;
}(SunoError));
exports.SessionError = SessionError;
var FeedError = /** @class */ (function (_super) {
    __extends(FeedError, _super);
    function FeedError(message, data) {
        var _this = _super.call(this, message) || this;
        _this.data = data;
        return _this;
    }
    return FeedError;
}(SunoError));
exports.FeedError = FeedError;
var GenerateError = /** @class */ (function (_super) {
    __extends(GenerateError, _super);
    function GenerateError(reason, title, description) {
        var _this = _super.call(this, reason) || this;
        _this.reason = reason;
        _this.title = title;
        _this.description = description;
        return _this;
    }
    return GenerateError;
}(SunoError));
exports.GenerateError = GenerateError;
var RatelimitError = /** @class */ (function (_super) {
    __extends(RatelimitError, _super);
    function RatelimitError() {
        return _super.call(this, "Rate limited", "Please wait.", "Please wait for your other generations to finish.") || this;
    }
    return RatelimitError;
}(GenerateError));
exports.RatelimitError = RatelimitError;
var InsufficientCreditsError = /** @class */ (function (_super) {
    __extends(InsufficientCreditsError, _super);
    function InsufficientCreditsError() {
        return _super.call(this, "Insufficient credits", "Need at least 10 credits to create.", "Upgrade your account to get more credits!") || this;
    }
    return InsufficientCreditsError;
}(GenerateError));
exports.InsufficientCreditsError = InsufficientCreditsError;
var ElevatedUsageError = /** @class */ (function (_super) {
    __extends(ElevatedUsageError, _super);
    function ElevatedUsageError() {
        return _super.call(this, "Elevated usage", "We are seeing elevated usage.", "Generations are currently only available for Pro and Premier subscribers.") || this;
    }
    return ElevatedUsageError;
}(GenerateError));
exports.ElevatedUsageError = ElevatedUsageError;
var UnknownError = /** @class */ (function (_super) {
    __extends(UnknownError, _super);
    function UnknownError() {
        return _super.call(this, "Unknown error", "An error occurred.", "A system error occurred.") || this;
    }
    return UnknownError;
}(GenerateError));
exports.UnknownError = UnknownError;
