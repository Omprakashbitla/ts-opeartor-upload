"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[990],{

/***/ 70990
/*!*******************************************************!*\
  !*** ./src/app/calendar-modal/calendar-modal.page.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalendarModalPage: () => (/* binding */ CalendarModalPage)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 25558);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 74474);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 70600);
/* harmony import */ var _services_date_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/date-service */ 18149);
/* harmony import */ var _services_util_provider__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../services/util-provider */ 81101);
/* harmony import */ var _services_theme_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../services/theme-service */ 99692);
/* harmony import */ var _services_common_storage__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../services/common-storage */ 96970);
/* harmony import */ var _services_global_data_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/global-data.service */ 7516);
/* harmony import */ var _services_api_factory__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../services/api-factory */ 59348);
/* harmony import */ var _services_fare_calendar_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../services/fare-calendar.service */ 5468);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _components_tan_calendar_tan_calendar__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../components/tan-calendar/tan-calendar */ 94370);
var _CalendarModalPage;













const _c0 = () => ({
  "font-size": "16px"
});
const _c1 = () => ({});
function CalendarModalPage_ion_buttons_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-buttons", 12)(1, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_buttons_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function CalendarModalPage_ion_buttons_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-buttons", 7)(1, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_buttons_3_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function CalendarModalPage_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngStyle", ctx_r1.metaData.msiteFolder == "cbustheme" ? _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](2, _c0) : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](3, _c1));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.title, " ");
  }
}
function CalendarModalPage_div_6_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r1.sbRoute);
  }
}
function CalendarModalPage_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 17)(1, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Date of journey");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, CalendarModalPage_div_6_span_3_Template, 2, 1, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.sbRoute);
  }
}
function CalendarModalPage_ion_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_button_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.clear());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Clear ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function CalendarModalPage_ion_content_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-content", 22)(1, "tan-calendar", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onDateSelect", function CalendarModalPage_ion_content_10_Template_tan_calendar_onDateSelect_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.dateSelected($event));
    })("onMonthChange", function CalendarModalPage_ion_content_10_Template_tan_calendar_onMonthChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.onCalendarMonthChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", ctx_r1.theme.themeColorName + "theme");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("headerBackground", ctx_r1.calendarStyling.headerBackground)("headerText", ctx_r1.calendarStyling.headerText)("btnPrimary", ctx_r1.calendarStyling.btnPrimary)("btnSecondary", ctx_r1.calendarStyling.btnSecondary)("btnText", ctx_r1.calendarStyling.btnText)("deactivatePastDate", ctx_r1.calendarStyling.deactivatePastDate)("dateSelected", ctx_r1.departureDate)("minDateSelection", ctx_r1.minDateSelection)("maxDateSelection", ctx_r1.maxDateSelection)("deactivateFutureDate", ctx_r1.deactivateFutureDate)("dateFormat", ctx_r1.calendarStyling.dateFormat)("showFareCalendar", ctx_r1.showFareCalendar)("fares", ctx_r1.fares)("fareLoading", ctx_r1.fareLoading)("fareCurrencySym", ctx_r1.fareCurrencySym)("lowestFareDates", ctx_r1.lowestFareDates)("useBackendLowestFare", ctx_r1.useBackendLowestFare);
  }
}
function CalendarModalPage_ion_content_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-content", 24)(1, "div", 25)(2, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_content_11_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.sbPickQuickDate(0));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Today");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_content_11_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.sbPickQuickDate(1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Tomorrow");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_content_11_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.sbPickQuickDate(2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 27)(9, "tan-calendar", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onDateSelect", function CalendarModalPage_ion_content_11_Template_tan_calendar_onDateSelect_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.sbDatePicked($event));
    })("onMonthChange", function CalendarModalPage_ion_content_11_Template_tan_calendar_onMonthChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.onCalendarMonthChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("sb-chip--selected", ctx_r1.sbIsQuickDateSelected(0));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.sbIsQuickDateDisabled(0));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("sb-chip--selected", ctx_r1.sbIsQuickDateSelected(1));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.sbIsQuickDateDisabled(1));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("sb-chip--selected", ctx_r1.sbIsQuickDateSelected(2));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.sbIsQuickDateDisabled(2));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r1.sbDayAfterLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("headerBackground", "#FFFFFF")("headerText", "#0B2540")("btnPrimary", "#FFFFFF")("btnSecondary", "#0A6E7F")("btnText", "#0B2540")("deactivatePastDate", ctx_r1.calendarStyling.deactivatePastDate)("dateSelected", ctx_r1.departureDate)("minDateSelection", ctx_r1.minDateSelection)("maxDateSelection", ctx_r1.maxDateSelection)("deactivateFutureDate", ctx_r1.deactivateFutureDate)("dateFormat", ctx_r1.calendarStyling.dateFormat)("showFareCalendar", ctx_r1.showFareCalendar)("fares", ctx_r1.fares)("fareLoading", ctx_r1.fareLoading)("fareCurrencySym", ctx_r1.fareCurrencySym)("lowestFareDates", ctx_r1.lowestFareDates)("useBackendLowestFare", ctx_r1.useBackendLowestFare);
  }
}
function CalendarModalPage_ion_footer_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-footer", 28)(1, "div", 29)(2, "div", 30)(3, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Selected");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_ion_footer_12_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.sbConfirmDate());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, " Confirm date ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate3"]("", ctx_r1.sbPendingDate == null ? null : ctx_r1.sbPendingDate.dayNameShort, ", ", ctx_r1.sbPendingDate == null ? null : ctx_r1.sbPendingDate.day, " ", ctx_r1.sbPendingDate == null ? null : ctx_r1.sbPendingDate.monthNameShort, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx_r1.sbPendingDate || !ctx_r1.sbPendingDate.day);
  }
}
function CalendarModalPage_ion_content_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-content", 22)(1, "tan-calendar", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onDateSelect", function CalendarModalPage_ion_content_13_Template_tan_calendar_onDateSelect_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.dateSelected($event));
    })("onMonthChange", function CalendarModalPage_ion_content_13_Template_tan_calendar_onMonthChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.onCalendarMonthChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", ctx_r1.theme.themeColorName + "theme");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("headerBackground", ctx_r1.calendarStyling.headerBackground)("headerText", ctx_r1.calendarStyling.headerText)("btnPrimary", ctx_r1.calendarStyling.btnPrimary)("btnSecondary", ctx_r1.calendarStyling.btnSecondary)("btnText", ctx_r1.calendarStyling.btnText)("deactivatePastDate", ctx_r1.calendarStyling.deactivatePastDate)("dateSelected", ctx_r1.departureDate)("minDateSelection", ctx_r1.minDateSelection)("maxDateSelection", ctx_r1.maxDateSelection)("deactivateFutureDate", ctx_r1.deactivateFutureDate)("dateFormat", ctx_r1.calendarStyling.dateFormat)("showFareCalendar", ctx_r1.showFareCalendar)("fares", ctx_r1.fares)("fareLoading", ctx_r1.fareLoading)("fareCurrencySym", ctx_r1.fareCurrencySym)("lowestFareDates", ctx_r1.lowestFareDates)("useBackendLowestFare", ctx_r1.useBackendLowestFare);
  }
}
class CalendarModalPage {
  constructor(navCtrl, modalController, dateService, util, params, theme, commonStorage, globalData, apiFactory, fareCalendarService) {
    this.navCtrl = navCtrl;
    this.modalController = modalController;
    this.dateService = dateService;
    this.util = util;
    this.params = params;
    this.theme = theme;
    this.commonStorage = commonStorage;
    this.globalData = globalData;
    this.apiFactory = apiFactory;
    this.fareCalendarService = fareCalendarService;
    this.title = "Select Date";
    this.deactivateFutureDate = false;
    this.showClear = false;
    this.departureDateReturn = {};
    this.minDateSelection = {};
    this.maxDateSelection = {};
    this.departureDate = {
      day: 0,
      month: 0,
      year: 0,
      monthName: 'Jan',
      dayName: "Sun",
      formattedDate: '00-00-0000'
    };
    this.calendarStyling = {
      headerBackground: "#777",
      headerText: "#222",
      btnPrimary: "#fff",
      btnSecondary: "#FF5722",
      btnText: "#000",
      height: '34px',
      width: '600px',
      firstDayOfWeek: 'su',
      dateFormat: 'dd-mm-yyyy',
      sunHighlight: true,
      deactivatePastDate: true
    };
    this.showFareCalendar = false;
    this.fares = {};
    this.lowestFareDates = {};
    this.useBackendLowestFare = true;
    this.fareLoading = false;
    this.fareCurrencySym = '₹';
    this.fareMonth$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.fareCache = {};
    this.currentFareKey = '';
    // seabirdThemeNew: holds the picked date until the user taps "Confirm date"
    this.sbPendingDate = null;
    this.sbRoute = '';
    this.metaData = this.commonStorage.getItem('metaData');
    this.departureDate = params.get('departureDate');
    this.type = params.get('type');
    this.departureDateReturn = params.get('departureDateReturn');
    if (!this.departureDateReturn) {
      this.departureDateReturn;
    }
    this.showPastDate = params.get('showPastDate');
    this.deactivateFutureDate = params.get('deactivateFutureDate');
    this.title = params.get('title');
    this.type = params.get('type');
    this.maxDateSelection = params.get('maxDateSelection');
    this.sbRoute = params.get('sbRoute') || '';
    this.calendarStyling.deactivatePastDate = !this.showPastDate;
    this.fareOriginId = params.get('fareOriginId');
    this.fareDestinationId = params.get('fareDestinationId');
    this.showFareCalendar = params.get('showFareCalendar') === true && !!this.fareOriginId && !!this.fareDestinationId;
    this.useBackendLowestFare = this.type != 2;
    if (this.showFareCalendar && this.metaData && this.metaData.currencySym) {
      this.fareCurrencySym = this.metaData.currencySym;
    }
    if (this.departureDateReturn) {
      this.showClear = Object.keys(this.departureDateReturn).length > 0;
    }
    if (this.type == 2) {
      if (Object.keys(this.departureDateReturn).length == 0) {
        let dt = new Date(new Date(this.departureDate.year, this.departureDate.month, this.departureDate.day + 1));
        this.departureDateReturn = {
          day: dt.getDate(),
          month: dt.getMonth(),
          year: dt.getFullYear(),
          dayName: this.util.getDayName(dt.getDay()),
          monthName: this.util.getMonthName(dt.getMonth()),
          formattedDate: this.dateService.preZero(dt.getDate()) + "-" + this.dateService.preZero(dt.getMonth()) + "-" + dt.getFullYear()
        };
      }
      this.minDateSelection = this.departureDate;
      this.departureDate = this.departureDateReturn;
    }
  }
  ngOnInit() {
    var _this$metaData;
    if (((_this$metaData = this.metaData) === null || _this$metaData === void 0 ? void 0 : _this$metaData.msiteFolder) === 'seabirdThemeNew') {
      if (this.departureDate && this.departureDate.day > 0) {
        this.sbPendingDate = this.departureDate;
      } else {
        this.sbPickQuickDate(0); // default to today
      }
    }
    if (!this.showFareCalendar) {
      return;
    }
    this.fareSub = this.fareMonth$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(m => {
      if (this.fareCache[m.key]) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)({
          year: m.year,
          month: m.month,
          ...this.fareCache[m.key],
          ok: true
        });
      }
      this.fareLoading = true;
      return this.fareCalendarService.getMonth(this.fareOriginId, this.fareDestinationId, m.year, m.month);
    })).subscribe(res => {
      const r = {
        key: res.year + '-' + res.month,
        fares: res.fares,
        lowestFareDates: res.lowestFareDates,
        ok: res.ok
      };
      if (r.ok) {
        this.fareCache[r.key] = {
          fares: r.fares,
          lowestFareDates: r.lowestFareDates
        };
      }
      if (r.key === this.currentFareKey) {
        this.fares = r.fares;
        this.lowestFareDates = r.lowestFareDates;
        this.fareLoading = false;
      }
    });
  }
  ngOnDestroy() {
    if (this.fareSub) {
      this.fareSub.unsubscribe();
    }
  }
  onCalendarMonthChange(event) {
    if (!this.showFareCalendar || !event) {
      return;
    }
    const year = Number(event.year);
    const month = Number(event.month);
    const key = year + '-' + month;
    Promise.resolve().then(() => {
      var _this$fareCache$key, _this$fareCache$key2;
      if (key === this.currentFareKey) {
        return;
      }
      this.currentFareKey = key;
      this.fares = ((_this$fareCache$key = this.fareCache[key]) === null || _this$fareCache$key === void 0 ? void 0 : _this$fareCache$key.fares) || {};
      this.lowestFareDates = ((_this$fareCache$key2 = this.fareCache[key]) === null || _this$fareCache$key2 === void 0 ? void 0 : _this$fareCache$key2.lowestFareDates) || {};
      this.fareLoading = false;
      if (this.isMonthBeyondMax(year, month)) {
        return;
      }
      this.fareMonth$.next({
        key,
        year,
        month
      });
    });
  }
  isMonthBeyondMax(year, month) {
    const max = this.maxDateSelection;
    if (!max || !max.year || !max.month) {
      return false;
    }
    return new Date(year, month - 1, 1) > new Date(max.year, max.month - 1, max.day || 1);
  }
  dismiss() {
    this.modalController.dismiss();
  }
  // ── seabirdThemeNew calendar helpers ──────────────────────────────────────
  sbDatePicked(event) {
    this.sbPendingDate = event;
    this.departureDate = event;
  }
  sbIsQuickDateDisabled(offset) {
    if (this.type != 2 || !this.minDateSelection) return false;
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const min = new Date(this.minDateSelection.year, this.minDateSelection.month - 1, this.minDateSelection.day);
    return d < min;
  }
  sbPickQuickDate(offset) {
    if (this.sbIsQuickDateDisabled(offset)) return;
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const m = d.getMonth() + 1;
    const pad = n => n < 10 ? '0' + n : '' + n;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthsFull = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const picked = {
      day: d.getDate(),
      month: m,
      year: d.getFullYear(),
      dayNameShort: days[d.getDay()],
      dayName: days[d.getDay()],
      monthNameShort: monthsShort[d.getMonth()],
      monthName: monthsFull[d.getMonth()],
      formattedDate: pad(d.getDate()) + '-' + pad(m) + '-' + d.getFullYear()
    };
    this.sbPendingDate = picked;
    this.departureDate = {
      ...picked
    };
  }
  sbConfirmDate() {
    const d = this.sbPendingDate;
    if (d && d.day) {
      this.modalController.dismiss(d);
    }
  }
  sbIsQuickDateSelected(offset) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const p = this.sbPendingDate;
    return !!p && p.day === d.getDate() && p.month === d.getMonth() + 1 && p.year === d.getFullYear();
  }
  get sbDayAfterLabel() {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + d.getDate();
  }
  get sbDisplayDate() {
    if (this.sbPendingDate && this.sbPendingDate.day) return this.sbPendingDate;
    if (this.departureDate && this.departureDate.day > 0) return this.departureDate;
    return null;
  }
  dateSelected(event) {
    this.departureDate = event;
    this.modalController.dismiss(this.departureDate);
  }
  clear() {
    this.globalData.DEPARTURE_DATE_RETURN = {};
    this.commonStorage.setItem('travelDateReturn', {});
    this.modalController.dismiss({});
  }
}
_CalendarModalPage = CalendarModalPage;
_CalendarModalPage.ɵfac = function CalendarModalPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CalendarModalPage)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NavController), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_date_service__WEBPACK_IMPORTED_MODULE_6__.DateService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_util_provider__WEBPACK_IMPORTED_MODULE_7__.UtilProvider), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NavParams), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_theme_service__WEBPACK_IMPORTED_MODULE_8__.ThemeService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_common_storage__WEBPACK_IMPORTED_MODULE_9__.CommonStorage), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_global_data_service__WEBPACK_IMPORTED_MODULE_10__.GlobalDataService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_api_factory__WEBPACK_IMPORTED_MODULE_11__.ApiFactory), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_fare_calendar_service__WEBPACK_IMPORTED_MODULE_12__.FareCalendarService));
};
_CalendarModalPage.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: _CalendarModalPage,
  selectors: [["app-calendar-modal"]],
  standalone: false,
  decls: 14,
  vars: 10,
  consts: [["mode", "md", 3, "ngClass"], ["slot", "start", 4, "ngIf"], ["slot", "end", 4, "ngIf"], [1, "header-div-2", 2, "display", "flex"], ["style", "margin: 0px 16px;", "class", "head ", 3, "ngStyle", 4, "ngIf"], ["class", "sb-cal-header-text", 4, "ngIf"], [1, "back-btn", 3, "click"], ["slot", "end"], ["mode", "md", "class", "clear-date", 3, "click", 4, "ngIf"], [3, "ngClass", 4, "ngIf"], ["class", "sb-calendar", 4, "ngIf"], ["class", "sb-cal-footer ion-no-border", 4, "ngIf"], ["slot", "start"], ["mode", "md", 2, "font-size", "18px", 3, "click"], ["name", "arrow-back", "color", "default"], ["name", "close-outline", 2, "width", "24px", "color", "#ffffff"], [1, "head", 2, "margin", "0px 16px", 3, "ngStyle"], [1, "sb-cal-header-text"], [1, "sb-cal-header__title"], ["class", "sb-cal-header__subtitle", 4, "ngIf"], [1, "sb-cal-header__subtitle"], ["mode", "md", 1, "clear-date", 3, "click"], [3, "ngClass"], [3, "onDateSelect", "onMonthChange", "headerBackground", "headerText", "btnPrimary", "btnSecondary", "btnText", "deactivatePastDate", "dateSelected", "minDateSelection", "maxDateSelection", "deactivateFutureDate", "dateFormat", "showFareCalendar", "fares", "fareLoading", "fareCurrencySym", "lowestFareDates", "useBackendLowestFare"], [1, "sb-calendar"], [1, "sb-chips", "sb-chips--cal"], ["type", "button", 1, "sb-chip", 3, "click", "disabled"], [1, "sb-cal-card"], [1, "sb-cal-footer", "ion-no-border"], [1, "sb-cal-footer__inner"], [1, "sb-cal-footer__info"], [1, "sb-cal-footer__label"], [1, "sb-cal-footer__value"], ["type", "button", 1, "sb-btn-primary", "sb-cal-footer__btn", 3, "click", "disabled"]],
  template: function CalendarModalPage_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar", 0);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, CalendarModalPage_ion_buttons_2_Template, 3, 0, "ion-buttons", 1)(3, CalendarModalPage_ion_buttons_3_Template, 3, 0, "ion-buttons", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](5, CalendarModalPage_div_5_Template, 2, 4, "div", 4)(6, CalendarModalPage_div_6_Template, 4, 1, "div", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CalendarModalPage_Template_div_click_7_listener() {
        return ctx.dismiss();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "ion-buttons", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, CalendarModalPage_ion_button_9_Template, 2, 0, "ion-button", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](10, CalendarModalPage_ion_content_10_Template, 2, 18, "ion-content", 9)(11, CalendarModalPage_ion_content_11_Template, 10, 27, "ion-content", 10)(12, CalendarModalPage_ion_footer_12_Template, 9, 4, "ion-footer", 11)(13, CalendarModalPage_ion_content_13_Template, 2, 18, "ion-content", 9);
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", ctx.metaData.msiteFolder == "networktheme" ? "bg-network" : "bg-default");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder != "networktheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder == "networktheme" || ctx.metaData.msiteFolder == "cbustheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder !== "seabirdThemeNew");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder === "seabirdThemeNew");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.type == 2 && ctx.showClear);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder == "cbustheme" || ctx.metaData.msiteFolder == "ourbustheme" || ctx.metaData.msiteFolder == null || ctx.metaData.msiteFolder == "" || ctx.metaData.msiteFolder == "networktheme" || ctx.metaData.msiteFolder == "shyamolitheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder === "seabirdThemeNew");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder === "seabirdThemeNew");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder == "seabirdTheme");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgStyle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _components_tan_calendar_tan_calendar__WEBPACK_IMPORTED_MODULE_14__.TanCalendar],
  styles: [".bg-network[_ngcontent-%COMP%] {\n  --background: var(--homeBgColor) !important;\n  --color: var(--primaryText) !important;\n}\n\n.bg-default[_ngcontent-%COMP%] {\n  --background: var(--iconsAndButtonsColor) !important;\n  --color: var(--primaryText) !important;\n}"]
});

/***/ },

/***/ 94370
/*!*********************************************************!*\
  !*** ./src/app/components/tan-calendar/tan-calendar.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TanCalendar: () => (/* binding */ TanCalendar)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var src_app_services_common_storage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/common-storage */ 96970);
var _TanCalendar;





const _c0 = () => ({
  "background": "var(--primary) !important"
});
const _c1 = () => ({
  "background": "var(--iconsAndButtonsColor) !important"
});
const _c2 = a0 => ({
  "transparent": a0
});
const _c3 = a0 => ({
  "color": a0
});
const _c4 = () => ({
  "color": "white"
});
const _c5 = () => ({
  "color": "var(--primaryText)"
});
const _c6 = a0 => ({
  "background-color": a0
});
const _c7 = (a0, a1, a2, a3, a4, a5, a6, a7, a8) => ({
  "unit older": a0,
  "unit next-month": a1,
  "unit": a2,
  "today": a3,
  "past": a4,
  "future": a5,
  "inactive": a6,
  "selected": a7,
  "lowest-fare": a8
});
const _c8 = (a0, a1) => ({
  "background-color": a0,
  "color": a1
});
function TanCalendar_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 13)(1, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function TanCalendar_div_4_Template_div_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.prevMonth());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 16)(4, "b", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function TanCalendar_div_4_Template_div_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.nextMonth());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", ctx_r1.metaData.msiteFolder == "cbustheme" ? _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](6, _c0) : _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](7, _c1));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](8, _c2, ctx_r1.hidePreviosMonth()));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](10, _c3, ctx_r1.headerText));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"]("", ctx_r1.visibleMonth.monthTxt, " ", ctx_r1.visibleMonth.year, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](12, _c2, ctx_r1.hideNextMonth()));
  }
}
function TanCalendar_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 20)(1, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function TanCalendar_div_5_Template_div_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.prevMonth());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 16)(4, "b", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function TanCalendar_div_5_Template_div_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.nextMonth());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](6, _c2, ctx_r1.hidePreviosMonth()));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](8, _c3, ctx_r1.headerText));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", ctx_r1.metaData.msiteFolder == "cbustheme" ? _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](10, _c4) : _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](11, _c5));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"]("", ctx_r1.visibleMonth.monthTxt, " ", ctx_r1.visibleMonth.year, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](12, _c2, ctx_r1.hideNextMonth()));
  }
}
function TanCalendar_div_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 26)(1, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const days_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](days_r4);
  }
}
function TanCalendar_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, TanCalendar_div_6_div_1_Template, 3, 1, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r1.weekDays);
  }
}
function TanCalendar_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 29)(1, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const days_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("sb-weekday-selected", i_r6 === ctx_r1.selectedWeekDayIdx);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](days_r5);
  }
}
function TanCalendar_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, TanCalendar_div_7_div_1_Template, 3, 3, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](2, _c6, ctx_r1.headerBackground));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r1.weekDays);
  }
}
function TanCalendar_div_10_div_1_b_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "b", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const d_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction2"](2, _c8, ctx_r1.isSelectedDay(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo) ? ctx_r1.headerBackground : ctx_r1.btnPrimary, ctx_r1.isSelectedDay(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo) ? "#fff" : ctx_r1.btnText));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](d_r8.day);
  }
}
function TanCalendar_div_10_div_1_ng_container_3_small_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "small", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const d_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r1.fareCurrencySym + " " + ctx_r1.getFare(d_r8));
  }
}
function TanCalendar_div_10_div_1_ng_container_3_small_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "small", 38);
  }
}
function TanCalendar_div_10_div_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, TanCalendar_div_10_div_1_ng_container_3_small_1_Template, 2, 1, "small", 35)(2, TanCalendar_div_10_div_1_ng_container_3_small_2_Template, 1, 0, "small", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const d_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.getFare(d_r8) !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.fareLoading && ctx_r1.getFare(d_r8) === null && ctx_r1.isFareSelectable(d_r8));
  }
}
function TanCalendar_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function TanCalendar_div_10_div_1_Template_div_click_0_listener() {
      const d_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.cellClicked(d_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, TanCalendar_div_10_div_1_b_2_Template, 2, 5, "b", 33)(3, TanCalendar_div_10_div_1_ng_container_3_Template, 3, 2, "ng-container", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const d_r8 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](4, _c6, ctx_r1.btnPrimary))("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunctionV"](6, _c7, [d_r8.cmo === ctx_r1.PREV_MONTH, d_r8.cmo === ctx_r1.NEXT_MONTH, d_r8.cmo === ctx_r1.CURR_MONTH || d_r8.cmo !== ctx_r1.CURR_MONTH, ctx_r1.isCurrDay(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo), ctx_r1.isPast(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo), ctx_r1.isFuture(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo) || ctx_r1.isGreaterThanMax(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo) || ctx_r1.isLessThanMin(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo), ctx_r1.isLessThanDate(d_r8), ctx_r1.isSelectedDay(d_r8.day, d_r8.month, d_r8.year, d_r8.cmo), ctx_r1.showFareCalendar && ctx_r1.isLowestFare(d_r8)]));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", d_r8.cmo === ctx_r1.CURR_MONTH);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.showFareCalendar && d_r8.cmo === ctx_r1.CURR_MONTH);
  }
}
function TanCalendar_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, TanCalendar_div_10_div_1_Template, 4, 16, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const w_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", w_r9);
  }
}
class TanCalendar {
  constructor(elem, commanStorage) {
    this.elem = elem;
    this.commanStorage = commanStorage;
    this.showSelector = false;
    this.visibleMonth = {
      monthTxt: '',
      monthNbr: 0,
      year: 0
    };
    this.selectedDate = {
      year: 0,
      month: 0,
      day: 0
    };
    this.weekDays = [];
    this.dates = [];
    this.selectionDayTxt = '';
    this.dayIdx = 0;
    this.today = null;
    // hour:string;
    // minute:string;
    // ampm:string;
    this.time = {
      hour: '12',
      minute: '00',
      ampm: 'AM',
      formattedTime: ''
    };
    this.PREV_MONTH = 1;
    this.CURR_MONTH = 2;
    this.NEXT_MONTH = 3;
    // Default options
    this.dayLabels = {
      su: 'Sun',
      mo: 'Mon',
      tu: 'Tue',
      we: 'Wed',
      th: 'Thu',
      fr: 'Fri',
      sa: 'Sat'
    };
    this.dayLabelsShort = {
      su: 'S',
      mo: 'M',
      tu: 'T',
      we: 'W',
      th: 'T',
      fr: 'F',
      sa: 'S'
    };
    this.dayLabels_full = {
      su: 'Sunday',
      mo: 'Monday',
      tu: 'Tuesday',
      we: 'Wednesday',
      th: 'Thursday',
      fr: 'Friday',
      sa: 'Saturday'
    };
    // dayLabels = { su: 'sunday', mo: 'monday', tu: 'tuesday', we: 'wednesday', th: 'thursday', fr: 'friday', sa: 'saturday' };
    this.dayLabelsArray = {
      1: 'Sun',
      2: 'Mon',
      3: 'Tue',
      4: 'Wed',
      5: 'Thu',
      6: 'Fri',
      7: 'Sat'
    };
    this.dayLabelsArray_full = {
      1: 'Sunday',
      2: 'Monday',
      3: 'Tuesday',
      4: 'Wednesday',
      5: 'Thursday',
      6: 'Friday',
      7: 'Saturday'
    };
    this.monthLabels = {
      1: 'Jan',
      2: 'Feb',
      3: 'Mar',
      4: 'Apr',
      5: 'May',
      6: 'Jun',
      7: 'Jul',
      8: 'Aug',
      9: 'Sep',
      10: 'Oct',
      11: 'Nov',
      12: 'Dec'
    };
    this.monthLabels_full = {
      1: 'January',
      2: 'February',
      3: 'March',
      4: 'April',
      5: 'May',
      6: 'June',
      7: 'July',
      8: 'August',
      9: 'September',
      10: 'October',
      11: 'November',
      12: 'December'
    };
    this.todayBtnTxt = 'Today';
    this.hours = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
    this.minutes = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59'];
    this.CalWidth = '600px';
    this.headerBackground = "#699DE7";
    this.headerText = "#777";
    this.btnPrimary = "#699DE7";
    this.btnSecondary = "#99bDE7";
    this.btnText = "#fff";
    this.dateFormat = "mm-dd-yyyy";
    this.height = '34px';
    this.width = '600px';
    this.firstDayOfWeek = 'su';
    this.sunHighlight = true;
    this.deactivatePastDate = false;
    this.deactivateFutureDate = false;
    this.showTime = false;
    this.timeFormat = '12';
    // Fare calendar (opt-in). Inactive unless the caller explicitly sets showFareCalendar = true.
    this.showFareCalendar = false;
    this.fares = {}; // key: 'YYYY-MM-DD'
    this.fareLoading = false;
    this.fareCurrencySym = '₹';
    this.lowestFareDates = {}; // backend lowest_fare flags, key: 'YYYY-MM-DD'
    this.useBackendLowestFare = false; // true: highlight from backend flag; false: frontend calculation (return calendar)
    this.lowestFare = null; // used only when useBackendLowestFare is false
    this.onDateSelect = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.onMonthChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.today = new Date();
  }
  ngOnInit() {
    this.openBtnClicked();
    // Custom Editing Pardeep
    this.metaData = this.commanStorage.getItem("metaData");
    this.border = 'none';
    let doc = document.getElementsByTagName('html')[0];
    doc.addEventListener('click', event => {
      true;
      if (this.showSelector && event.target && this.elem.nativeElement !== event.target && !this.elem.nativeElement.contains(event.target)) {
        this.showSelector = true;
      }
    }, true);
    // Custom Editing Pardeep
    let days = ['su', 'mo', 'tu', 'we', 'th', 'fr', 'sa'];
    this.dayIdx = days.indexOf(this.firstDayOfWeek);
    if (this.dayIdx !== -1) {
      let idx = this.dayIdx;
      if (typeof this.dateFormat === 'undefined') {
        this.dateFormat = 'mm-dd-yyyy';
      }
      for (var i = 0; i < days.length; i++) {
        if (this.metaData.msiteFolder == 'cbustheme') {
          this.weekDays.push(this.dayLabelsShort[days[idx]]);
        } else {
          this.weekDays.push(this.dayLabels[days[idx]]);
        }
        idx = days[idx] === 'sa' ? 0 : idx + 1;
      }
    }
    //this.time = this.formatAMPM(new Date());
  }
  formatAMPM(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let ampm = '';
    if (this.timeFormat == '12') {
      ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      minutes = minutes < 10 ? '0' + minutes : minutes;
    }
    var strTime = hours + ':' + minutes + ' ' + ampm;
    // return strTime;
    return {
      hour: hours,
      minute: minutes,
      ampm: ampm,
      formattedTime: strTime
    };
  }
  addHour(type) {
    if (type == 1) {
      this.timeFormat == '12' ? this.time["hour"] < 12 ? this.time["hour"] = this.addZero(parseInt(this.time['hour']) + 1) : this.time["hour"] = this.addZero(parseInt(this.time['hour'])) : this.time["hour"] < 23 ? this.time["hour"]++ : this.time["hour"] = this.time["hour"];
    } else {
      this.time["hour"] > 0 ? this.time["hour"] = this.addZero(parseInt(this.time['hour']) - 1) : '';
    }
    this.time["formattedTime"] = this.time["hour"] + ':' + this.time["minute"] + ' ' + this.time["ampm"];
  }
  addMinute(type) {
    if (type == 1) {
      this.time["minute"] < 59 ? this.time["minute"] = this.addZero(parseInt(this.time['minute']) + 1) : '';
    } else {
      this.time["minute"] > 0 ? this.time["minute"] = this.addZero(parseInt(this.time['minute']) - 1) : '';
    }
    this.time["formattedTime"] = this.time["hour"] + ':' + this.time["minute"] + ' ' + this.time["ampm"];
  }
  addZero(value) {
    if (value < 10) return '0' + value;else return value;
  }
  ampmChange() {
    this.time["formattedTime"] = this.time["hour"] + ':' + this.time["minute"] + ' ' + this.time["ampm"];
  }
  ngOnChanges(changes) {
    if (this.showFareCalendar && !this.useBackendLowestFare && (changes['fares'] || changes['showFareCalendar'] || changes['minDateSelection'] || changes['maxDateSelection'])) {
      this.computeLowestFare();
    }
    try {
      this.selectionDayTxt = changes['dateSelected'].currentValue;
      if (this.selectionDayTxt !== '') {
        if (this.dateSelected) {
          this.selectedDate.day = this.dateSelected.day;
          this.selectedDate.month = this.dateSelected.month;
          this.selectedDate.year = this.dateSelected.year;
          this.visibleMonth = {
            monthTxt: this.dateSelected.monthName,
            monthNbr: this.dateSelected.month,
            year: this.dateSelected.year
          };
          this.createMonth(this.dateSelected.month, this.dateSelected.year);
        }
        if (this.dateSelected && this.dateSelected['time']) {
          this.time = this.dateSelected.time;
        } else {
          this.time = this.formatAMPM(new Date());
        }
        //let fmt =  this.dateFormat;
        // let dpos:number = fmt.indexOf('dd');
        // let mpos:number = fmt.indexOf('mm');
        // let ypos:number = fmt.indexOf('yyyy');
        //this.selectedDate = {day: dpos, month: mpos, year: ypos};
        //this.formatDate(this.dateFormat);
        //this.selectedDate = {day: parseInt(this.selectionDayTxt.substring(dpos, dpos + 2)),
        //month: parseInt(this.selectionDayTxt.substring(mpos, mpos + 2)),
        //year: parseInt(this.selectionDayTxt.substring(ypos, ypos + 4))};
      }
    } catch (e) {}
  }
  // Function for get Events List API //
  // API_getEvent() {
  // 	let url_newEvent = this.base_path_service.base_path_event() + 'event/?year='+this.visibleMonth.year+'&month='+this.visibleMonth.monthNbr;
  // 	this.base_path_service.GetRequestbase_path_servic(url_newEvent)
  // 		.subscribe(res=> {
  //             this.EventsBooked = res[0].json;
  //             this.createEventCalendar();
  // 		},
  // 		err=> {
  // 		})
  // }
  // Function for get Events List API //
  openBtnClicked() {
    this.showSelector = !this.showSelector;
    if (this.showSelector) {
      let y = 0,
        m = 0;
      if (this.selectedDate.year === 0 && this.selectedDate.month === 0 && this.selectedDate.day === 0) {
        y = this.today.getFullYear();
        m = this.today.getMonth() + 1;
      } else {
        y = this.selectedDate.year;
        m = this.selectedDate.month;
      }
      // Set current month
      this.visibleMonth = {
        monthTxt: this.monthLabels_full[m],
        monthNbr: m,
        year: y
      };
      // Create current month
      this.createMonth(m, y);
    }
  }
  prevMonth() {
    if (!this.hidePreviosMonth()) {
      let m = this.visibleMonth.monthNbr;
      let y = this.visibleMonth.year;
      if (m === 1) {
        m = 12;
        y--;
      } else {
        m--;
      }
      this.visibleMonth = {
        monthTxt: this.monthText(m),
        monthNbr: m,
        year: y
      };
      this.createMonth(m, y);
    }
    // this.API_getEvent();
  }
  nextMonth() {
    if (!this.hideNextMonth()) {
      let m = this.visibleMonth.monthNbr;
      let y = this.visibleMonth.year;
      if (m === 12) {
        m = 1;
        y++;
      } else {
        m++;
      }
      this.visibleMonth = {
        monthTxt: this.monthText(m),
        monthNbr: m,
        year: y
      };
      this.createMonth(m, y);
    }
    // this.API_getEvent();
  }
  cellClicked(cell) {
    // Cell clicked in the selector
    if (cell.cmo !== this.CURR_MONTH) return;
    if (this.minDateSelection && Object.keys(this.minDateSelection).length > 0) {
      if (new Date(this.minDateSelection.year, this.minDateSelection.month, this.minDateSelection.day) > new Date(cell.year, cell.month, cell.day)) {
        return;
      }
    }
    if (this.maxDateSelection && Object.keys(this.maxDateSelection).length > 0) {
      if (new Date(this.maxDateSelection.year, this.maxDateSelection.month, this.maxDateSelection.day) < new Date(cell.year, cell.month, cell.day)) {
        return;
      }
    }
    if (!this.isPast(cell.day, cell.month, cell.year, cell.cmo) && !this.isFuture(cell.day, cell.month, cell.year, cell.cmo)) {
      if (cell.cmo === this.PREV_MONTH) {
        // Previous month of day
        this.prevMonth();
      } else if (cell.cmo === this.CURR_MONTH) {
        // Current month of day
        this.selectDate(cell);
      } else if (cell.cmo === this.NEXT_MONTH) {
        // Next month of day
        this.nextMonth();
      }
    }
  }
  selectDate(date) {
    this.selectedDate = {
      day: date.day,
      month: date.month,
      year: date.year
    };
    this.selectionDayTxt = this.formatDate(date);
    // Custom Editing Pardeep
    this.showSelector = true;
    // Custom Editing Pardeep
    let selD = new Date(date.year, date.month - 1, date.day, 0, 0, 0, 0);
    //let epoAPI_getEventc = selD.getTime() / 1000.0;
    this.dateSelected = {
      day: date.day,
      month: date.month,
      year: date.year,
      dayNameShort: this.dayLabelsArray[selD.getDay() + 1],
      dayName: this.dayLabelsArray_full[selD.getDay() + 1],
      monthNameShort: this.monthLabels[date.month],
      monthName: this.monthLabels_full[date.month],
      formattedDate: this.selectionDayTxt
    };
    if (this.showTime) return;
    if (this.minDateSelection && Object.keys(this.minDateSelection).length > 0) {
      if (new Date(this.minDateSelection.year, this.minDateSelection.month, this.minDateSelection.day) <= new Date(date.year, date.month, date.day)) {
        this.onDateSelect.emit({
          day: date.day,
          month: date.month,
          year: date.year,
          dayName: this.dayLabelsArray_full[selD.getDay() + 1],
          dayNameShort: this.dayLabelsArray[selD.getDay() + 1],
          monthName: this.monthLabels_full[date.month],
          monthNameShort: this.monthLabels[date.month],
          formattedDate: this.selectionDayTxt
        });
      } else {
        return;
      }
    } else if (this.maxDateSelection && Object.keys(this.maxDateSelection).length > 0) {
      if (new Date(this.maxDateSelection.year, this.maxDateSelection.month, this.maxDateSelection.day) >= new Date(date.year, date.month, date.day)) {
        this.onDateSelect.emit({
          day: date.day,
          month: date.month,
          year: date.year,
          dayName: this.dayLabelsArray_full[selD.getDay() + 1],
          dayNameShort: this.dayLabelsArray[selD.getDay() + 1],
          monthName: this.monthLabels_full[date.month],
          monthNameShort: this.monthLabels[date.month],
          formattedDate: this.selectionDayTxt
        });
      } else {
        return;
      }
    } else {
      this.onDateSelect.emit({
        day: date.day,
        month: date.month,
        year: date.year,
        dayName: this.dayLabelsArray_full[selD.getDay() + 1],
        dayNameShort: this.dayLabelsArray[selD.getDay() + 1],
        monthName: this.monthLabels_full[date.month],
        monthNameShort: this.monthLabels[date.month],
        formattedDate: this.selectionDayTxt
      });
    }
  }
  isLessThanDate(date) {
    this.selectionDayTxt = this.formatDate(date);
    let selD = new Date(date.year, date.month - 1, date.day, 0, 0, 0, 0);
    if (Object.keys(this.minDateSelection).length > 0) {
      // Ensure correct comparison of date values
      if (new Date(this.minDateSelection.year, this.minDateSelection.month - 1, this.minDateSelection.day) > new Date(date.year, date.month - 1, date.day)) {
        return true;
      }
    }
    return false;
  }
  preZero(val) {
    // Prepend zero if smaller than 10
    return val < '10' ? '0' + val : val;
  }
  formatDate(val) {
    return this.dateFormat.replace('yyyy', val.year).replace('mm', this.preZero(val.month)).replace('dd', this.preZero(val.day));
  }
  monthText(m) {
    // Returns mont as a text
    return this.monthLabels_full[m];
  }
  monthStartIdx(y, m) {
    // Month start index
    let d = new Date();
    d.setDate(1);
    d.setMonth(m - 1);
    d.setFullYear(y);
    let idx = d.getDay() + this.sundayIdx();
    return idx >= 7 ? idx - 7 : idx;
  }
  daysInMonth(m, y) {
    // Return number of days of current month
    return new Date(y, m, 0).getDate();
  }
  daysInPrevMonth(m, y) {
    // Return number of days of the previous month
    if (m === 1) {
      m = 12;
      y--;
    } else {
      m--;
    }
    return this.daysInMonth(m, y);
  }
  isCurrDay(d, m, y, cmo) {
    // Check is a given date the current date
    return d === this.today.getDate() && m === this.today.getMonth() + 1 && y === this.today.getFullYear() && cmo === 2;
  }
  get selectedWeekDayIdx() {
    if (!this.selectedDate || !this.selectedDate.day || !this.selectedDate.month || !this.selectedDate.year) return -1;
    const d = new Date(this.selectedDate.year, this.selectedDate.month - 1, this.selectedDate.day);
    return (d.getDay() - this.dayIdx + 7) % 7;
  }
  isSelectedDay(d, m, y, cmo) {
    // Check is a given date the current date
    if (this.dateSelected) {
      return d === this.dateSelected.day && m === this.dateSelected.month && y === this.dateSelected.year && cmo === 2;
    }
    return false;
  }
  isPast(d, m, y, cmo) {
    if (this.deactivatePastDate) {
      let month = m;
      switch (cmo) {
        case this.PREV_MONTH:
          month = m - 2;
          break;
        case this.CURR_MONTH:
          month = m - 1;
          break;
        default:
          break;
      }
      let dt = new Date(y, month, d + 1);
      if (dt < this.today) {
        return true;
      }
      return false;
    }
    return false;
  }
  isFuture(d, m, y, cmo) {
    if (this.deactivateFutureDate) {
      let month = m;
      switch (cmo) {
        case this.NEXT_MONTH:
          month = m;
          break;
        case this.CURR_MONTH:
          month = m - 1;
          break;
        default:
          break;
      }
      let dt = new Date(y, month, d);
      if (dt > this.today) {
        return true;
      }
      return false;
    }
    return false;
  }
  isLessThanMin(d, m, y, cmo) {
    if (this.minDateSelection && Object.keys(this.minDateSelection).length > 0) {
      if (new Date(this.minDateSelection.year, this.minDateSelection.month, this.minDateSelection.day) <= new Date(y, m, d)) {
        // this.onDateSelect.emit({
        //     day: this.selectedDate.day,
        //     month: this.selectedDate.month,
        //     year: this.selectedDate.year,
        //     dayName: this.dayLabelsArray[selD.getDay() + 1],
        //     monthName: this.monthLabels[this.selectedDate.month],
        //     formattedDate: this.selectionDayTxt
        // });
        return false;
      } else {
        return true;
      }
    }
    return false;
  }
  isGreaterThanMax(d, m, y, cmo) {
    if (this.maxDateSelection && Object.keys(this.maxDateSelection).length > 0) {
      if (new Date(this.maxDateSelection.year, this.maxDateSelection.month, this.maxDateSelection.day) >= new Date(y, m, d)) {
        // this.onDateSelect.emit({
        //     day: this.selectedDate.day,
        //     month: this.selectedDate.month,
        //     year: this.selectedDate.year,
        //     dayName: this.dayLabelsArray[selD.getDay() + 1],
        //     monthName: this.monthLabels[this.selectedDate.month],
        //     formattedDate: this.selectionDayTxt
        // });
        return false;
      } else {
        return true;
      }
    }
    return false;
  }
  hidePreviosMonth() {
    if (this.deactivatePastDate) {
      let m = this.visibleMonth.monthNbr - 1;
      let y = this.visibleMonth.year;
      let dt = new Date();
      let mt = dt.getMonth();
      let yt = dt.getFullYear();
      if (m <= mt && y <= yt) {
        return true;
      }
    }
    return false;
  }
  hideNextMonth() {
    if (this.deactivateFutureDate) {
      let m = this.visibleMonth.monthNbr - 1;
      let y = this.visibleMonth.year;
      let dt = new Date();
      let mt = dt.getMonth();
      let yt = dt.getFullYear();
      if (m >= mt && y >= yt) {
        return true;
      }
    }
    return false;
  }
  sundayIdx() {
    // Index of Sunday day
    return this.dayIdx > 0 ? 7 - this.dayIdx : 0;
  }
  createMonth(m, y) {
    let selD = new Date(y, m - 1, 1, 0, 0, 0, 0);
    this.onMonthChange.emit({
      day: 1,
      month: m,
      year: y,
      dayName: this.dayLabelsArray_full[selD.getDay() + 1],
      dayNameShort: this.dayLabelsArray[selD.getDay() + 1],
      monthName: this.monthLabels_full[m],
      monthNameShort: this.monthLabels_full[m],
      formattedDate: "01-" + this.preZero(m.toString()) + "-" + y
    });
    this.dates.length = 0;
    let monthStart = this.monthStartIdx(y, m);
    let dInThisM = this.daysInMonth(m, y);
    let dInPrevM = this.daysInPrevMonth(m, y);
    let sunIdx = this.sundayIdx();
    let dayNbr = 1;
    let cmo = this.PREV_MONTH;
    for (var i = 1; i < 7; i++) {
      var week = [];
      if (i === 1) {
        // First week
        var pm = dInPrevM - monthStart + 1;
        // Previous month
        for (var j = pm; j <= dInPrevM; j++) {
          week.push({
            day: j,
            month: m,
            year: y,
            cmo: cmo,
            currDay: this.isCurrDay(j, m, y, cmo),
            sun: week.length === sunIdx
          });
        }
        cmo = this.CURR_MONTH;
        // Current month
        var daysLeft = 7 - week.length;
        for (var j = 0; j < daysLeft; j++) {
          week.push({
            day: dayNbr,
            month: m,
            year: y,
            cmo: cmo,
            currDay: this.isCurrDay(dayNbr, m, y, cmo),
            sun: week.length === sunIdx
          });
          dayNbr++;
        }
      } else {
        // Rest of the weeks
        for (var j = 1; j < 8; j++) {
          if (dayNbr > dInThisM) {
            // Next month
            dayNbr = 1;
            cmo = this.NEXT_MONTH;
          }
          week.push({
            day: dayNbr,
            month: m,
            year: y,
            cmo: cmo,
            currDay: this.isCurrDay(dayNbr, m, y, cmo),
            sun: week.length === sunIdx
          });
          dayNbr++;
        }
      }
      this.dates.push(week);
    }
    if (this.showFareCalendar && !this.useBackendLowestFare) {
      this.computeLowestFare();
    }
  }
  // ---- Fare calendar helpers (only used when showFareCalendar is true) ----
  fareKey(d) {
    return d.year + '-' + String(d.month).padStart(2, '0') + '-' + String(d.day).padStart(2, '0');
  }
  // Same rules the template uses to grey out a cell (past / future / > max / < min).
  isFareSelectable(d) {
    return d.cmo === this.CURR_MONTH && !this.isPast(d.day, d.month, d.year, d.cmo) && !this.isFuture(d.day, d.month, d.year, d.cmo) && !this.isGreaterThanMax(d.day, d.month, d.year, d.cmo) && !this.isLessThanMin(d.day, d.month, d.year, d.cmo);
  }
  getFare(d) {
    if (!this.showFareCalendar || !this.fares || !this.isFareSelectable(d)) {
      return null;
    }
    const fare = this.fares[this.fareKey(d)];
    return typeof fare === 'number' && isFinite(fare) ? fare : null;
  }
  // Highlight only when the date has a valid fare and is selectable (getFare() !== null), plus:
  // backend lowest_fare === true (onward), or equals the frontend-calculated lowest (return).
  isLowestFare(d) {
    const fare = this.getFare(d);
    if (fare === null) {
      return false;
    }
    if (this.useBackendLowestFare) {
      return !!this.lowestFareDates && this.lowestFareDates[this.fareKey(d)] === true;
    }
    return this.lowestFare !== null && fare === this.lowestFare;
  }
  computeLowestFare() {
    let lowest = null;
    for (const week of this.dates) {
      for (const d of week) {
        const fare = this.getFare(d);
        if (fare !== null && (lowest === null || fare < lowest)) {
          lowest = fare;
        }
      }
    }
    this.lowestFare = lowest;
  }
  selectDateTime() {
    let selD = new Date(this.selectedDate.year, this.selectedDate.month - 1, this.selectedDate.day, 0, 0, 0, 0);
    this.dateSelected.time = {
      // return strTime;
      hour: this.time['hour'],
      minute: this.time['minute'],
      ampm: this.time['ampm'],
      formattedTime: this.time['hour'] + ':' + this.time['minute'] + ' ' + this.time['ampm']
    };
    // this.onDateSelect.emit({
    //     day: this.selectedDate.day,
    //     month: this.selectedDate.month,
    //     year: this.selectedDate.year,
    //     dayName: this.dayLabelsArray[selD.getDay() + 1],
    //     monthName: this.monthLabels[this.selectedDate.month],
    //     formattedDate: this.selectionDayTxt,
    //     time:this.time
    // });
    this.onDateSelect.emit(this.dateSelected);
  }
}
_TanCalendar = TanCalendar;
_TanCalendar.ɵfac = function TanCalendar_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TanCalendar)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_services_common_storage__WEBPACK_IMPORTED_MODULE_2__.CommonStorage));
};
_TanCalendar.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
  type: _TanCalendar,
  selectors: [["tan-calendar"]],
  inputs: {
    CalWidth: "CalWidth",
    headerBackground: "headerBackground",
    headerText: "headerText",
    btnPrimary: "btnPrimary",
    btnSecondary: "btnSecondary",
    btnText: "btnText",
    dateFormat: "dateFormat",
    height: "height",
    width: "width",
    border: "border",
    firstDayOfWeek: "firstDayOfWeek",
    sunHighlight: "sunHighlight",
    deactivatePastDate: "deactivatePastDate",
    deactivateFutureDate: "deactivateFutureDate",
    dateSelected: "dateSelected",
    minDateSelection: "minDateSelection",
    maxDateSelection: "maxDateSelection",
    showTime: "showTime",
    timeFormat: "timeFormat",
    showFareCalendar: "showFareCalendar",
    fares: "fares",
    fareLoading: "fareLoading",
    fareCurrencySym: "fareCurrencySym",
    lowestFareDates: "lowestFareDates",
    useBackendLowestFare: "useBackendLowestFare"
  },
  outputs: {
    onDateSelect: "onDateSelect",
    onMonthChange: "onMonthChange"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]],
  decls: 13,
  vars: 7,
  consts: [[1, "tan-calendar"], [1, ""], [1, "col-sm-12", "col-md-12", 2, "z-index", "1000"], [1, "Event-calendar"], ["class", "years clearfix", 3, "ngStyle", 4, "ngIf"], ["class", "years clearfix", "style", "background: var(--iconsAndButtonsColor) !important", 4, "ngIf"], ["class", "clearfix WeekDays", "style", "background-color: white;", 4, "ngIf"], ["class", "clearfix WeekDays", 3, "ngStyle", 4, "ngIf"], [1, "days"], [1, "clearfix"], [4, "ngFor", "ngForOf"], [1, "clear"], ["id", "divcalendartable"], [1, "years", "clearfix", 3, "ngStyle"], [1, "unit", "prev", 2, "text-align", "left", "padding-left", "10px", 3, "click", "ngClass"], ["name", "chevron-back-outline", 2, "color", "white", "font-size", "22px"], [1, "monyear", "uppercase", 3, "ngStyle"], [2, "color", "white", "font-size", "16px"], [1, "unit", "next", 2, "text-align", "right", "padding-right", "10px", 3, "click", "ngClass"], ["name", "chevron-forward-outline", 2, "color", "white", "font-size", "22px"], [1, "years", "clearfix", 2, "background", "var(--iconsAndButtonsColor) !important"], ["name", "return-up-back-outline", 2, "color", "var(--primaryText)"], [3, "ngStyle"], ["name", "return-up-forward-outline", 2, "color", "var(--primaryText)"], [1, "clearfix", "WeekDays", 2, "background-color", "white"], ["class", "unit", "style", "color: #5F5F5F;", 4, "ngFor", "ngForOf"], [1, "unit", 2, "color", "#5F5F5F"], [1, "clearfix", "WeekDays", 3, "ngStyle"], ["class", "unit", 4, "ngFor", "ngForOf"], [1, "unit"], ["tappable", "", 3, "click", 4, "ngFor", "ngForOf"], ["tappable", "", 3, "click"], [3, "ngStyle", "ngClass"], [3, "ngStyle", 4, "ngIf"], [4, "ngIf"], ["class", "fare-text", 4, "ngIf"], ["class", "fare-loader", 4, "ngIf"], [1, "fare-text"], [1, "fare-loader"]],
  template: function TanCalendar_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, TanCalendar_div_4_Template, 9, 14, "div", 4)(5, TanCalendar_div_5_Template, 9, 14, "div", 5)(6, TanCalendar_div_6_Template, 3, 1, "div", 6)(7, TanCalendar_div_7_Template, 3, 4, "div", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 8)(9, "div", 9);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](10, TanCalendar_div_10_Template, 2, 1, "div", 10);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](11, "div", 11);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()()();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](12, "div", 12);
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("fare-enabled", ctx.showFareCalendar);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder == "cbustheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder != "cbustheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder == "cbustheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.metaData.msiteFolder != "cbustheme");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.dates);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgStyle],
  styles: ["\n\n.header[_ngcontent-%COMP%]:after {\n  content: none;\n}\n\n.Event-calendar[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  color: black;\n  border-radius: 0px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n  -webkit-border-radius: 0px;\n  -moz-border-radius: 0px;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%] {\n  float: left;\n  width: 12.28%;\n  text-align: center;\n  color: #fff;\n}\n.Event-calendar[_ngcontent-%COMP%]   .unit.selected[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  background-color: var(--iconsAndButtonsColor) !important;\n  color: var(--primaryText) !important;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .prev[_ngcontent-%COMP%] {\n  text-align: left;\n  width: 34%;\n  display: flex;\n  height: 100%;\n  color: #999;\n  font-size: 7vw;\n  align-items: center;\n  justify-content: flex-start;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .next[_ngcontent-%COMP%] {\n  text-align: right;\n  width: 34%;\n  display: flex;\n  height: 100%;\n  color: #999;\n  font-size: 7vw;\n  align-items: center;\n  justify-content: flex-end;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 30px;\n  opacity: 0.55;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .prev[_ngcontent-%COMP%]   em[_ngcontent-%COMP%], \n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .next[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 30px;\n  height: 30px;\n  cursor: pointer;\n  border: 1px solid #666;\n  color: #666;\n  border-radius: 50%;\n  -webkit-border-radius: 50%;\n  -moz-border-radius: 50%;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .prev[_ngcontent-%COMP%]   em[_ngcontent-%COMP%]:before, \n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .next[_ngcontent-%COMP%]   em[_ngcontent-%COMP%]:before {\n  position: absolute;\n  display: block;\n  width: 0;\n  height: 0;\n  margin-top: 6px;\n  font-size: 0;\n  content: \"\";\n  border-style: solid;\n  border-width: 7px;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .prev[_ngcontent-%COMP%]   em[_ngcontent-%COMP%]:before {\n  top: 1px;\n  left: 2px;\n  border-color: transparent #666 transparent transparent;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .next[_ngcontent-%COMP%]   em[_ngcontent-%COMP%]:before {\n  top: 1px;\n  left: 12px;\n  border-color: transparent transparent transparent #666;\n}\n\n.years[_ngcontent-%COMP%] {\n  height: 12vw;\n  background: #FFDE21;\n  color: white;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .years[_ngcontent-%COMP%]   .monyear[_ngcontent-%COMP%] {\n  float: left;\n  width: 32%;\n  text-align: center;\n  text-transform: capitalize;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  font-size: 14px;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  border-top: 1px solid #d7dee8;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .WeekDays[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%] {\n  margin: 1%;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%] {\n  height: 60px;\n  \n\n  \n\n  \n\n  \n\n  margin: 1%;\n  overflow: hidden;\n  \n\n  \n\n  \n\n  height: 12vw;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: normal;\n  display: block;\n  width: 100%;\n  height: 100%;\n  border: 2px solid white;\n  \n\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:hover {\n  background: #ccc !important;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: red;\n  padding: 5px;\n  border-radius: 50%;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .tl[_ngcontent-%COMP%] {\n  z-index: 10;\n  position: absolute;\n  margin-left: -85%;\n  background: #f6bc41;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .tr[_ngcontent-%COMP%] {\n  z-index: 10;\n  position: absolute;\n  margin-left: -20%;\n  background: #3ab0d8;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .bl[_ngcontent-%COMP%] {\n  z-index: 10;\n  position: absolute;\n  margin-left: -40px;\n  margin-top: 31px;\n  background: #e9593e;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .br[_ngcontent-%COMP%] {\n  z-index: 10;\n  position: absolute;\n  margin-left: -20%;\n  \n\n  \n\n  \n\n  margin-top: 31px;\n  background: #656d78;\n}\n\n.Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit.older[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  width: auto;\n  height: auto;\n  color: #ddd;\n  cursor: default;\n  background-color: transparent;\n}\n\n\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  background: #e4ebf3;\n}\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 5px;\n  border-radius: 50%;\n}\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .glyphicon-header[_ngcontent-%COMP%] {\n  background: #f6bc41;\n}\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .glyphicon-eur[_ngcontent-%COMP%] {\n  background: #3ab0d8;\n}\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .glyphicon-king[_ngcontent-%COMP%] {\n  background: #656d78;\n}\n\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .glyphicon-plus[_ngcontent-%COMP%] {\n  background: #e9593e;\n}\n\n.today[_ngcontent-%COMP%] {\n  border: 1px solid --ion-color-primary;\n}\n\n.days[_ngcontent-%COMP%]   .unit.selected[_ngcontent-%COMP%] {\n  border: 1px solid --ion-color-primary;\n}\n\n.days[_ngcontent-%COMP%]   .unit.today[_ngcontent-%COMP%] {\n  border: 1px solid --ion-color-primary;\n}\n\n.past[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.past[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  opacity: 0.2;\n}\n\n.future[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.future[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  opacity: 0.2;\n}\n\n.transparent[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n\n.unit[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:hover   b[_ngcontent-%COMP%] {\n  opacity: 0.8 !important;\n}\n\n.inactive[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n\n\n\n@media screen and (max-device-width: 321px) and (orientation: portrait) {\n  \n\n  tan-calendar[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%] {\n    height: 39px;\n    border-radius: 50%;\n    overflow: hidden;\n    line-height: 39px;\n    padding: 0;\n  }\n  tan-calendar[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n    border: 0;\n  }\n}\n.clear[_ngcontent-%COMP%] {\n  clear: both;\n}\n\n.WeekDays[_ngcontent-%COMP%] {\n  padding: 2vw 0;\n  font-size: 4vw;\n}\n\n\n\n@media screen and (max-device-width: 640px) {\n  \n\n}\n\n\n@media screen and (min-device-width: 320px) and (-webkit-min-device-pixel-ratio: 2) {\n  \n\n}\n\n\n@media (device-height: 568px) and (device-width: 320px) and (-webkit-min-device-pixel-ratio: 2) {\n  \n\n}\n\n\n@media (min-device-height: 667px) and (min-device-width: 375px) and (-webkit-min-device-pixel-ratio: 3) {\n  \n\n}\n\n\n@media screen and (min-device-width: 768px) and (max-device-width: 1024px) {\n  \n\n}\n\n\n@media screen and (min-width: 1024px) {\n  \n\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%] {\n  height: 16vw;\n  border-radius: 8px;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  width: 9vw;\n  height: 9vw;\n  margin: 0.5vw auto 0;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .fare-text[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 2.6vw;\n  line-height: 1.4;\n  color: #555;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 6px;\n  margin-top: 5px;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit[_ngcontent-%COMP%]   .fare-loader[_ngcontent-%COMP%] {\n  display: block;\n  width: 60%;\n  height: 1.6vw;\n  margin: 1vw auto 0;\n  border-radius: 3px;\n  background: linear-gradient(90deg, #eee 25%, #ddd 50%, #eee 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_fare-shimmer 1.2s infinite linear;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit.lowest-fare[_ngcontent-%COMP%] {\n  background-color: #d7f2d9 !important;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit.lowest-fare[_ngcontent-%COMP%]:not(.selected)   b[_ngcontent-%COMP%] {\n  background-color: transparent !important;\n  color: #1b7f3b !important;\n}\n.tan-calendar.fare-enabled[_ngcontent-%COMP%]   .Event-calendar[_ngcontent-%COMP%]   .days[_ngcontent-%COMP%]   .unit.lowest-fare[_ngcontent-%COMP%]   .fare-text[_ngcontent-%COMP%] {\n  color: #1b7f3b;\n  font-weight: 600;\n  margin-right: 6px;\n  margin-top: 5px;\n}\n\n@keyframes _ngcontent-%COMP%_fare-shimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}"]
});

/***/ },

/***/ 5468
/*!***************************************************!*\
  !*** ./src/app/services/fare-calendar.service.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FareCalendarService: () => (/* binding */ FareCalendarService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 70980);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 96354);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 44668);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 88141);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _api_factory__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./api-factory */ 59348);
var _FareCalendarService;




class FareCalendarService {
  constructor(apiFactory) {
    this.apiFactory = apiFactory;
    this.cache = {};
    this.inFlight = {};
  }
  getMonth(originId, destinationId, year, month) {
    const key = originId + '-' + destinationId + '-' + year + '-' + String(month).padStart(2, '0');
    const cached = this.cache[key];
    if (cached && Date.now() < cached.expiresAt) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)({
        year,
        month,
        fares: cached.fares,
        lowestFareDates: cached.lowestFareDates,
        ok: true
      });
    }
    if (cached) {
      delete this.cache[key];
    }
    if (!this.inFlight[key]) {
      this.inFlight[key] = this.apiFactory.fare_calendar(originId, destinationId, year, month).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.tap)(res => {
        if (res.ok && res.fares && Object.keys(res.fares).length > 0) {
          this.cache[key] = {
            fares: res.fares,
            lowestFareDates: res.lowestFareDates || {},
            expiresAt: Date.now() + FareCalendarService.CACHE_TTL_MS
          };
        }
      }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.finalize)(() => {
        delete this.inFlight[key];
      }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.shareReplay)({
        bufferSize: 1,
        refCount: false
      }));
    }
    return this.inFlight[key];
  }
  getFaresForDates(originId, destinationId, dates) {
    if (!originId || !destinationId || !dates || dates.length === 0) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)({});
    }
    const months = [];
    dates.forEach(d => {
      if (d && d.year && d.month && !months.some(m => m.year === d.year && m.month === d.month)) {
        months.push({
          year: d.year,
          month: d.month
        });
      }
    });
    if (months.length === 0) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)({});
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.forkJoin)(months.map(m => this.getMonth(originId, destinationId, m.year, m.month))).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(results => {
      const merged = {};
      results.forEach(r => {
        if (r && r.ok && r.fares) {
          Object.assign(merged, r.fares);
        }
      });
      return merged;
    }));
  }
}
_FareCalendarService = FareCalendarService;
_FareCalendarService.CACHE_TTL_MS = 5 * 60 * 1000;
_FareCalendarService.ɵfac = function FareCalendarService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FareCalendarService)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵinject"](_api_factory__WEBPACK_IMPORTED_MODULE_7__.ApiFactory));
};
_FareCalendarService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjectable"]({
  token: _FareCalendarService,
  factory: _FareCalendarService.ɵfac,
  providedIn: 'root'
});

/***/ },

/***/ 92771
/*!**************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/ReplaySubject.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReplaySubject: () => (/* binding */ ReplaySubject)
/* harmony export */ });
/* harmony import */ var _Subject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Subject */ 18530);
/* harmony import */ var _scheduler_dateTimestampProvider__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./scheduler/dateTimestampProvider */ 86129);


class ReplaySubject extends _Subject__WEBPACK_IMPORTED_MODULE_0__.Subject {
  constructor(_bufferSize = Infinity, _windowTime = Infinity, _timestampProvider = _scheduler_dateTimestampProvider__WEBPACK_IMPORTED_MODULE_1__.dateTimestampProvider) {
    super();
    this._bufferSize = _bufferSize;
    this._windowTime = _windowTime;
    this._timestampProvider = _timestampProvider;
    this._buffer = [];
    this._infiniteTimeWindow = true;
    this._infiniteTimeWindow = _windowTime === Infinity;
    this._bufferSize = Math.max(1, _bufferSize);
    this._windowTime = Math.max(1, _windowTime);
  }
  next(value) {
    const {
      isStopped,
      _buffer,
      _infiniteTimeWindow,
      _timestampProvider,
      _windowTime
    } = this;
    if (!isStopped) {
      _buffer.push(value);
      !_infiniteTimeWindow && _buffer.push(_timestampProvider.now() + _windowTime);
    }
    this._trimBuffer();
    super.next(value);
  }
  _subscribe(subscriber) {
    this._throwIfClosed();
    this._trimBuffer();
    const subscription = this._innerSubscribe(subscriber);
    const {
      _infiniteTimeWindow,
      _buffer
    } = this;
    const copy = _buffer.slice();
    for (let i = 0; i < copy.length && !subscriber.closed; i += _infiniteTimeWindow ? 1 : 2) {
      subscriber.next(copy[i]);
    }
    this._checkFinalizedStatuses(subscriber);
    return subscription;
  }
  _trimBuffer() {
    const {
      _bufferSize,
      _timestampProvider,
      _buffer,
      _infiniteTimeWindow
    } = this;
    const adjustedBufferSize = (_infiniteTimeWindow ? 1 : 2) * _bufferSize;
    _bufferSize < Infinity && adjustedBufferSize < _buffer.length && _buffer.splice(0, _buffer.length - adjustedBufferSize);
    if (!_infiniteTimeWindow) {
      const now = _timestampProvider.now();
      let last = 0;
      for (let i = 1; i < _buffer.length && _buffer[i] <= now; i += 2) {
        last = i;
      }
      last && _buffer.splice(0, last + 1);
    }
  }
}
//# sourceMappingURL=ReplaySubject.js.map

/***/ },

/***/ 97647
/*!****************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/share.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   share: () => (/* binding */ share)
/* harmony export */ });
/* harmony import */ var _observable_innerFrom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../observable/innerFrom */ 58750);
/* harmony import */ var _Subject__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Subject */ 18530);
/* harmony import */ var _Subscriber__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Subscriber */ 62998);
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/lift */ 39974);




function share(options = {}) {
  const {
    connector = () => new _Subject__WEBPACK_IMPORTED_MODULE_1__.Subject(),
    resetOnError = true,
    resetOnComplete = true,
    resetOnRefCountZero = true
  } = options;
  return wrapperSource => {
    let connection;
    let resetConnection;
    let subject;
    let refCount = 0;
    let hasCompleted = false;
    let hasErrored = false;
    const cancelReset = () => {
      resetConnection === null || resetConnection === void 0 ? void 0 : resetConnection.unsubscribe();
      resetConnection = undefined;
    };
    const reset = () => {
      cancelReset();
      connection = subject = undefined;
      hasCompleted = hasErrored = false;
    };
    const resetAndUnsubscribe = () => {
      const conn = connection;
      reset();
      conn === null || conn === void 0 ? void 0 : conn.unsubscribe();
    };
    return (0,_util_lift__WEBPACK_IMPORTED_MODULE_3__.operate)((source, subscriber) => {
      refCount++;
      if (!hasErrored && !hasCompleted) {
        cancelReset();
      }
      const dest = subject = subject !== null && subject !== void 0 ? subject : connector();
      subscriber.add(() => {
        refCount--;
        if (refCount === 0 && !hasErrored && !hasCompleted) {
          resetConnection = handleReset(resetAndUnsubscribe, resetOnRefCountZero);
        }
      });
      dest.subscribe(subscriber);
      if (!connection && refCount > 0) {
        connection = new _Subscriber__WEBPACK_IMPORTED_MODULE_2__.SafeSubscriber({
          next: value => dest.next(value),
          error: err => {
            hasErrored = true;
            cancelReset();
            resetConnection = handleReset(reset, resetOnError, err);
            dest.error(err);
          },
          complete: () => {
            hasCompleted = true;
            cancelReset();
            resetConnection = handleReset(reset, resetOnComplete);
            dest.complete();
          }
        });
        (0,_observable_innerFrom__WEBPACK_IMPORTED_MODULE_0__.innerFrom)(source).subscribe(connection);
      }
    })(wrapperSource);
  };
}
function handleReset(reset, on, ...args) {
  if (on === true) {
    reset();
    return;
  }
  if (on === false) {
    return;
  }
  const onSubscriber = new _Subscriber__WEBPACK_IMPORTED_MODULE_2__.SafeSubscriber({
    next: () => {
      onSubscriber.unsubscribe();
      reset();
    }
  });
  return (0,_observable_innerFrom__WEBPACK_IMPORTED_MODULE_0__.innerFrom)(on(...args)).subscribe(onSubscriber);
}
//# sourceMappingURL=share.js.map

/***/ },

/***/ 44668
/*!**********************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/shareReplay.js ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   shareReplay: () => (/* binding */ shareReplay)
/* harmony export */ });
/* harmony import */ var _ReplaySubject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ReplaySubject */ 92771);
/* harmony import */ var _share__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./share */ 97647);


function shareReplay(configOrBufferSize, windowTime, scheduler) {
  let bufferSize;
  let refCount = false;
  if (configOrBufferSize && typeof configOrBufferSize === 'object') {
    ({
      bufferSize = Infinity,
      windowTime = Infinity,
      refCount = false,
      scheduler
    } = configOrBufferSize);
  } else {
    bufferSize = configOrBufferSize !== null && configOrBufferSize !== void 0 ? configOrBufferSize : Infinity;
  }
  return (0,_share__WEBPACK_IMPORTED_MODULE_1__.share)({
    connector: () => new _ReplaySubject__WEBPACK_IMPORTED_MODULE_0__.ReplaySubject(bufferSize, windowTime, scheduler),
    resetOnError: true,
    resetOnComplete: false,
    resetOnRefCountZero: refCount
  });
}
//# sourceMappingURL=shareReplay.js.map

/***/ }

}]);