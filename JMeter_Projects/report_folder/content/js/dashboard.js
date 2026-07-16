/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "/css/latofonts.css-5"], "isController": false}, {"data": [1.0, 500, 1500, "/index.html-1"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/HTC_M9.jpg-27"], "isController": false}, {"data": [0.5, 500, 1500, "/imgs/HTC_M9.jpg-67"], "isController": false}, {"data": [1.0, 500, 1500, "/about_demo_hls_2M.m3u8-29"], "isController": false}, {"data": [1.0, 500, 1500, "/blazemeter-favicon-32x32.png-31"], "isController": false}, {"data": [1.0, 500, 1500, "/check-59"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/bootstrap/dist/js/bootstrap.min.js-18"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/videojs-contrib-hls/dist/videojs-contrib-hls.min.js-53"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/videojs-contrib-hls/dist/videojs-contrib-hls.min.js-13"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/Lumia_1520.jpg-24"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/bootstrap/dist/js/bootstrap.min.js-55"], "isController": false}, {"data": [1.0, 500, 1500, "/about_demo_hls_1M.m3u8-68"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/Lumia_1520.jpg-63"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/video.js/dist/video-js.min.css-43"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/iphone_6.jpg-65"], "isController": false}, {"data": [1.0, 500, 1500, "/index.html-41"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/sony_vaio_5.jpg-30"], "isController": false}, {"data": [0.5, 500, 1500, "/node_modules/video.js/dist/video-js.min.css-4"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/front.jpg-47"], "isController": false}, {"data": [0.5, 500, 1500, "/api/browser/edge/navigate/3-2"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/jquery/dist/jquery.min.js-7"], "isController": false}, {"data": [1.0, 500, 1500, "/nexus1.jpg-49"], "isController": false}, {"data": [0.5, 500, 1500, "/node_modules/bootstrap/dist/css/bootstrap.min.css-3"], "isController": false}, {"data": [1.0, 500, 1500, "/css/latostyle.css-6"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/front.jpg-8"], "isController": false}, {"data": [0.5, 500, 1500, "/css/fonts/Lato-Regular.woff2-15"], "isController": false}, {"data": [1.0, 500, 1500, "/config.json-57"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/iphone_6.jpg-26"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/bootstrap/dist/css/bootstrap.min.css-42"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/galaxy_s6.jpg-23"], "isController": false}, {"data": [0.5, 500, 1500, "/imgs/sony_vaio_5.jpg-69"], "isController": false}, {"data": [1.0, 500, 1500, "/js/index.js-19"], "isController": false}, {"data": [1.0, 500, 1500, "/Samsung1.jpg-9"], "isController": false}, {"data": [1.0, 500, 1500, "/Samsung1.jpg-48"], "isController": false}, {"data": [1.0, 500, 1500, "TC_3"], "isController": true}, {"data": [0.0, 500, 1500, "TC_2"], "isController": true}, {"data": [0.0, 500, 1500, "TC_1"], "isController": true}, {"data": [1.0, 500, 1500, "/imgs/xperia_z5.jpg-66"], "isController": false}, {"data": [1.0, 500, 1500, "/css/latostyle.css-45"], "isController": false}, {"data": [1.0, 500, 1500, "/js/index.js-56"], "isController": false}, {"data": [0.5, 500, 1500, "/blazemeter-favicon-32x32.png-58"], "isController": false}, {"data": [1.0, 500, 1500, "/nexus1.jpg-10"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/tether/dist/js/tether.min.js-14"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/galaxy_s6.jpg-62"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/tether/dist/js/tether.min.js-54"], "isController": false}, {"data": [1.0, 500, 1500, "/iphone1.jpg-50"], "isController": false}, {"data": [1.0, 500, 1500, "/iphone1.jpg-11"], "isController": false}, {"data": [0.5, 500, 1500, "/config.json-20"], "isController": false}, {"data": [1.0, 500, 1500, "/entries-21"], "isController": false}, {"data": [1.0, 500, 1500, "/login-38"], "isController": false}, {"data": [0.5, 500, 1500, "/imgs/xperia_z5.jpg-28"], "isController": false}, {"data": [1.0, 500, 1500, "/entries-60"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/video.js/dist/video.min.js-52"], "isController": false}, {"data": [1.0, 500, 1500, "/index.m3u8-22"], "isController": false}, {"data": [1.0, 500, 1500, "/check-61"], "isController": false}, {"data": [1.0, 500, 1500, "/blazemeter-favicon-512x512.png-51"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/video.js/dist/video.min.js-12"], "isController": false}, {"data": [1.0, 500, 1500, "/blazemeter-favicon-512x512.png-16"], "isController": false}, {"data": [1.0, 500, 1500, "/css/latofonts.css-44"], "isController": false}, {"data": [1.0, 500, 1500, "/entries-32"], "isController": false}, {"data": [1.0, 500, 1500, "/node_modules/jquery/dist/jquery.min.js-46"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/Nexus_6.jpg-64"], "isController": false}, {"data": [1.0, 500, 1500, "/entries-72"], "isController": false}, {"data": [1.0, 500, 1500, "/imgs/Nexus_6.jpg-25"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 62, 0, 0.0, 360.53225806451616, 59, 892, 327.0, 680.6000000000001, 722.25, 892.0, 2.7676100348183197, 143.60176755981607, 1.7730873638514417], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["/css/latofonts.css-5", 1, 0, 0.0, 288.0, 288, 288, 288.0, 288.0, 288.0, 288.0, 3.472222222222222, 4.408094618055556, 2.010769314236111], "isController": false}, {"data": ["/index.html-1", 1, 0, 0.0, 479.0, 479, 479, 479.0, 479.0, 479.0, 479.0, 2.08768267223382, 9.818632567849686, 1.5351807150313153], "isController": false}, {"data": ["/imgs/HTC_M9.jpg-27", 1, 0, 0.0, 380.0, 380, 380, 380.0, 380.0, 380.0, 380.0, 2.631578947368421, 249.88178453947367, 1.6370271381578947], "isController": false}, {"data": ["/imgs/HTC_M9.jpg-67", 1, 0, 0.0, 723.0, 723, 723, 723.0, 723.0, 723.0, 723.0, 1.3831258644536653, 131.33482451590595, 0.8604015387275242], "isController": false}, {"data": ["/about_demo_hls_2M.m3u8-29", 1, 0, 0.0, 59.0, 59, 59, 59.0, 59.0, 59.0, 59.0, 16.949152542372882, 96.84520656779661, 9.765625], "isController": false}, {"data": ["/blazemeter-favicon-32x32.png-31", 1, 0, 0.0, 301.0, 301, 301, 301.0, 301.0, 301.0, 301.0, 3.3222591362126246, 6.359011627906977, 2.108855897009967], "isController": false}, {"data": ["/check-59", 1, 0, 0.0, 306.0, 306, 306, 306.0, 306.0, 306.0, 306.0, 3.2679738562091503, 1.4329299428104576, 1.7297283496732025], "isController": false}, {"data": ["/node_modules/bootstrap/dist/js/bootstrap.min.js-18", 1, 0, 0.0, 272.0, 272, 272, 272.0, 272.0, 272.0, 272.0, 3.676470588235294, 54.780847886029406, 2.1864947150735294], "isController": false}, {"data": ["/node_modules/videojs-contrib-hls/dist/videojs-contrib-hls.min.js-53", 1, 0, 0.0, 296.0, 296, 296, 296.0, 296.0, 296.0, 296.0, 3.3783783783783785, 240.39603568412164, 2.0652977195945947], "isController": false}, {"data": ["/node_modules/videojs-contrib-hls/dist/videojs-contrib-hls.min.js-13", 1, 0, 0.0, 329.0, 329, 329, 329.0, 329.0, 329.0, 329.0, 3.0395136778115504, 215.21775265957447, 1.8581401975683889], "isController": false}, {"data": ["/imgs/Lumia_1520.jpg-24", 1, 0, 0.0, 470.0, 470, 470, 470.0, 470.0, 470.0, 470.0, 2.127659574468085, 302.3479055851064, 1.3318650265957448], "isController": false}, {"data": ["/node_modules/bootstrap/dist/js/bootstrap.min.js-55", 1, 0, 0.0, 302.0, 302, 302, 302.0, 302.0, 302.0, 302.0, 3.3112582781456954, 49.840257657284766, 1.9692932533112584], "isController": false}, {"data": ["/about_demo_hls_1M.m3u8-68", 1, 0, 0.0, 301.0, 301, 301, 301.0, 301.0, 301.0, 301.0, 3.3222591362126246, 18.986191860465116, 1.9141922757475083], "isController": false}, {"data": ["/imgs/Lumia_1520.jpg-63", 1, 0, 0.0, 109.0, 109, 109, 109.0, 109.0, 109.0, 109.0, 9.174311926605505, 1303.7019782110092, 5.742904243119266], "isController": false}, {"data": ["/node_modules/video.js/dist/video-js.min.css-43", 1, 0, 0.0, 302.0, 302, 302, 302.0, 302.0, 302.0, 302.0, 3.3112582781456954, 39.912950124172184, 2.001629759933775], "isController": false}, {"data": ["/imgs/iphone_6.jpg-65", 1, 0, 0.0, 101.0, 101, 101, 101.0, 101.0, 101.0, 101.0, 9.900990099009901, 1945.8056157178216, 6.178449876237623], "isController": false}, {"data": ["/index.html-41", 1, 0, 0.0, 297.0, 297, 297, 297.0, 297.0, 297.0, 297.0, 3.3670033670033668, 16.239872685185187, 2.5745738636363638], "isController": false}, {"data": ["/imgs/sony_vaio_5.jpg-30", 1, 0, 0.0, 449.0, 449, 449, 449.0, 449.0, 449.0, 449.0, 2.2271714922048997, 197.424397967706, 1.396332126948775], "isController": false}, {"data": ["/node_modules/video.js/dist/video-js.min.css-4", 1, 0, 0.0, 706.0, 706, 706, 706.0, 706.0, 706.0, 706.0, 1.41643059490085, 17.08431081798867, 0.8562212287535411], "isController": false}, {"data": ["/imgs/front.jpg-47", 1, 0, 0.0, 300.0, 300, 300, 300.0, 300.0, 300.0, 300.0, 3.3333333333333335, 81.21419270833334, 2.0703125], "isController": false}, {"data": ["/api/browser/edge/navigate/3-2", 1, 0, 0.0, 892.0, 892, 892, 892.0, 892.0, 892.0, 892.0, 1.1210762331838564, 1.240409543161435, 2.722770109304933], "isController": false}, {"data": ["/node_modules/jquery/dist/jquery.min.js-7", 1, 0, 0.0, 393.0, 393, 393, 393.0, 393.0, 393.0, 393.0, 2.544529262086514, 89.94066078244275, 1.4909351145038168], "isController": false}, {"data": ["/nexus1.jpg-49", 1, 0, 0.0, 85.0, 85, 85, 85.0, 85.0, 85.0, 85.0, 11.76470588235294, 392.2334558823529, 7.261029411764706], "isController": false}, {"data": ["/node_modules/bootstrap/dist/css/bootstrap.min.css-3", 1, 0, 0.0, 718.0, 718, 718, 718.0, 718.0, 718.0, 718.0, 1.392757660167131, 38.89112552228412, 0.8500718140668524], "isController": false}, {"data": ["/css/latostyle.css-6", 1, 0, 0.0, 408.0, 408, 408, 408.0, 408.0, 408.0, 408.0, 2.450980392156863, 2.0704082414215685, 1.419366574754902], "isController": false}, {"data": ["/imgs/front.jpg-8", 1, 0, 0.0, 89.0, 89, 89, 89.0, 89.0, 89.0, 89.0, 11.235955056179774, 273.755705758427, 6.978581460674158], "isController": false}, {"data": ["/css/fonts/Lato-Regular.woff2-15", 1, 0, 0.0, 695.0, 695, 695, 695.0, 695.0, 695.0, 695.0, 1.4388489208633093, 257.1310139388489, 0.8810139388489209], "isController": false}, {"data": ["/config.json-57", 1, 0, 0.0, 302.0, 302, 302, 302.0, 302.0, 302.0, 302.0, 3.3112582781456954, 1.8464145281456954, 2.0889383278145695], "isController": false}, {"data": ["/imgs/iphone_6.jpg-26", 1, 0, 0.0, 370.0, 370, 370, 370.0, 370.0, 370.0, 370.0, 2.7027027027027026, 531.15234375, 1.6865498310810811], "isController": false}, {"data": ["/node_modules/bootstrap/dist/css/bootstrap.min.css-42", 1, 0, 0.0, 333.0, 333, 333, 333.0, 333.0, 333.0, 333.0, 3.003003003003003, 84.5239771021021, 1.832887575075075], "isController": false}, {"data": ["/imgs/galaxy_s6.jpg-23", 1, 0, 0.0, 430.0, 430, 430, 430.0, 430.0, 430.0, 430.0, 2.3255813953488373, 244.6697856104651, 1.4534883720930232], "isController": false}, {"data": ["/imgs/sony_vaio_5.jpg-69", 1, 0, 0.0, 641.0, 641, 641, 641.0, 641.0, 641.0, 641.0, 1.5600624024960998, 138.28947689157565, 0.9780859984399376], "isController": false}, {"data": ["/js/index.js-19", 1, 0, 0.0, 305.0, 305, 305, 305.0, 305.0, 305.0, 305.0, 3.278688524590164, 8.99077868852459, 1.834656762295082], "isController": false}, {"data": ["/Samsung1.jpg-9", 1, 0, 0.0, 324.0, 324, 324, 324.0, 324.0, 324.0, 324.0, 3.0864197530864197, 83.42676986882715, 1.9109278549382716], "isController": false}, {"data": ["/Samsung1.jpg-48", 1, 0, 0.0, 289.0, 289, 289, 289.0, 289.0, 289.0, 289.0, 3.4602076124567476, 93.53035791522493, 2.1423551038062287], "isController": false}, {"data": ["TC_3", 1, 0, 0.0, 474.0, 474, 474, 474.0, 474.0, 474.0, 474.0, 2.109704641350211, 3.1212915348101267, 1.2114319620253164], "isController": true}, {"data": ["TC_2", 1, 0, 0.0, 9268.0, 9268, 9268, 9268.0, 9268.0, 9268.0, 9268.0, 0.10789814415192059, 163.75777203819592, 1.988318339987052], "isController": true}, {"data": ["TC_1", 1, 0, 0.0, 12611.0, 12611, 12611, 12611.0, 12611.0, 12611.0, 12611.0, 0.07929585282689715, 134.6269346949092, 1.6429109507572752], "isController": true}, {"data": ["/imgs/xperia_z5.jpg-66", 1, 0, 0.0, 92.0, 92, 92, 92.0, 92.0, 92.0, 92.0, 10.869565217391305, 1528.1929347826087, 6.793478260869565], "isController": false}, {"data": ["/css/latostyle.css-45", 1, 0, 0.0, 330.0, 330, 330, 330.0, 330.0, 330.0, 330.0, 3.0303030303030303, 2.7758049242424243, 1.7548532196969697], "isController": false}, {"data": ["/js/index.js-56", 1, 0, 0.0, 90.0, 90, 90, 90.0, 90.0, 90.0, 90.0, 11.11111111111111, 30.381944444444446, 6.217447916666667], "isController": false}, {"data": ["/blazemeter-favicon-32x32.png-58", 1, 0, 0.0, 884.0, 884, 884, 884.0, 884.0, 884.0, 884.0, 1.1312217194570138, 2.16522907239819, 0.7180606617647058], "isController": false}, {"data": ["/nexus1.jpg-10", 1, 0, 0.0, 339.0, 339, 339, 339.0, 339.0, 339.0, 339.0, 2.949852507374631, 98.34762168141592, 1.8206120943952802], "isController": false}, {"data": ["/node_modules/tether/dist/js/tether.min.js-14", 1, 0, 0.0, 301.0, 301, 301, 301.0, 301.0, 301.0, 301.0, 3.3222591362126246, 29.501271802325583, 1.9563693936877078], "isController": false}, {"data": ["/imgs/galaxy_s6.jpg-62", 1, 0, 0.0, 388.0, 388, 388, 388.0, 388.0, 388.0, 388.0, 2.577319587628866, 271.154659310567, 1.6108247422680413], "isController": false}, {"data": ["/node_modules/tether/dist/js/tether.min.js-54", 1, 0, 0.0, 282.0, 282, 282, 282.0, 282.0, 282.0, 282.0, 3.5460992907801416, 32.19539561170213, 2.088181515957447], "isController": false}, {"data": ["/iphone1.jpg-50", 1, 0, 0.0, 78.0, 78, 78, 78.0, 78.0, 78.0, 78.0, 12.82051282051282, 436.9365985576923, 7.925180288461538], "isController": false}, {"data": ["/iphone1.jpg-11", 1, 0, 0.0, 90.0, 90, 90, 90.0, 90.0, 90.0, 90.0, 11.11111111111111, 378.6783854166667, 6.868489583333334], "isController": false}, {"data": ["/config.json-20", 1, 0, 0.0, 637.0, 637, 637, 637.0, 637.0, 637.0, 637.0, 1.5698587127158556, 0.8416527668759811, 0.9903600863422292], "isController": false}, {"data": ["/entries-21", 1, 0, 0.0, 490.0, 490, 490, 490.0, 490.0, 490.0, 490.0, 2.0408163265306123, 3.0153858418367347, 1.171875], "isController": false}, {"data": ["/login-38", 1, 0, 0.0, 335.0, 335, 335, 335.0, 335.0, 335.0, 335.0, 2.985074626865672, 1.7053404850746268, 2.01142723880597], "isController": false}, {"data": ["/imgs/xperia_z5.jpg-28", 1, 0, 0.0, 647.0, 647, 647, 647.0, 647.0, 647.0, 647.0, 1.5455950540958268, 217.30100463678517, 0.9659969088098918], "isController": false}, {"data": ["/entries-60", 1, 0, 0.0, 330.0, 330, 330, 330.0, 330.0, 330.0, 330.0, 3.0303030303030303, 4.921283143939394, 1.7400568181818181], "isController": false}, {"data": ["/node_modules/video.js/dist/video.min.js-52", 1, 0, 0.0, 410.0, 410, 410, 410.0, 410.0, 410.0, 410.0, 2.4390243902439024, 381.4834222560976, 1.4314977134146343], "isController": false}, {"data": ["/index.m3u8-22", 1, 0, 0.0, 209.0, 209, 209, 209.0, 209.0, 209.0, 209.0, 4.784688995215311, 5.9061004784688995, 2.7147502990430623], "isController": false}, {"data": ["/check-61", 1, 0, 0.0, 352.0, 352, 352, 352.0, 352.0, 352.0, 352.0, 2.840909090909091, 1.961447975852273, 1.8726695667613638], "isController": false}, {"data": ["/blazemeter-favicon-512x512.png-51", 1, 0, 0.0, 308.0, 308, 308, 308.0, 308.0, 308.0, 308.0, 3.246753246753247, 181.28551136363637, 2.067268668831169], "isController": false}, {"data": ["/node_modules/video.js/dist/video.min.js-12", 1, 0, 0.0, 393.0, 393, 393, 393.0, 393.0, 393.0, 393.0, 2.544529262086514, 398.8822956424936, 1.493420006361323], "isController": false}, {"data": ["/blazemeter-favicon-512x512.png-16", 1, 0, 0.0, 325.0, 325, 325, 325.0, 325.0, 325.0, 325.0, 3.076923076923077, 171.8028846153846, 1.9591346153846154], "isController": false}, {"data": ["/css/latofonts.css-44", 1, 0, 0.0, 81.0, 81, 81, 81.0, 81.0, 81.0, 81.0, 12.345679012345679, 17.10792824074074, 7.149402006172839], "isController": false}, {"data": ["/entries-32", 1, 0, 0.0, 478.0, 478, 478, 478.0, 478.0, 478.0, 478.0, 2.092050209205021, 3.1666775627615062, 1.2012944560669456], "isController": false}, {"data": ["/node_modules/jquery/dist/jquery.min.js-46", 1, 0, 0.0, 307.0, 307, 307, 307.0, 307.0, 307.0, 307.0, 3.257328990228013, 114.33733713355049, 1.9085912052117264], "isController": false}, {"data": ["/imgs/Nexus_6.jpg-64", 1, 0, 0.0, 314.0, 314, 314, 314.0, 314.0, 314.0, 314.0, 3.1847133757961785, 721.8383011544586, 1.9842257165605095], "isController": false}, {"data": ["/entries-72", 1, 0, 0.0, 474.0, 474, 474, 474.0, 474.0, 474.0, 474.0, 2.109704641350211, 3.1212915348101267, 1.2114319620253164], "isController": false}, {"data": ["/imgs/Nexus_6.jpg-25", 1, 0, 0.0, 345.0, 345, 345, 345.0, 345.0, 345.0, 345.0, 2.898550724637681, 656.9774682971015, 1.805932971014493], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 62, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
