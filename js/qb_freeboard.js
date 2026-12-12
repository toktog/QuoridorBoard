jQuery(function(){
	var b64chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	var b64idxs = [];
	var tempI;
	for(tempI=0; tempI<b64chars.length; tempI++){
		b64idxs[b64chars.charAt(tempI)] = tempI;
	}
	var aichars = 'abcdefghi';

	function createWholeBoard(idx, el){
		var bs = parseInt($(el).data('boardsize'), 10);

		var qbObj = {};
		initqbObj(qbObj);
		
		// Shortest-path highlights are visible by default.
		qbObj.showPath = true;	

		createAllHTML(el, bs);
		adjustAllEvents(el, bs, qbObj);
		
		$(el).on('mouseenter click', function(){
		qbActiveBoard = el;
	});
	}
	
	// ========================================
// WALL COUNTER RECTANGLES
// ========================================

// Creates 10 small rectangles.
function createWallCountBoxes() {

    var boxes = '';

    for (var i = 0; i < 10; i++) {
        boxes += '<span class="qb_wall_count_box"></span>';
    }

    return boxes;
}


// Updates the number of remaining walls.
function updateWallCount(el, selector, remaining) {

    var boxes = $(el).find(selector).children();

    boxes.each(function(index) {

        $(this).toggleClass(
            'qb_wall_count_empty',
            index >= remaining
        );

    });
}

	function createAllHTML(el, bs){
		var i;
		var tMargin = parseInt(bs/3, 10);

		var grids = '';
		var grids2 = '';
		
		for (i = 0; i < 81; i++) {

			var row = Math.floor(i / 9);
			var col = i % 9;

			var colorClass = (row + col) % 2 === 0
				? ' qb_board_light'
				: ' qb_board_dark';

			var rowClass = '';

			if (i >= 72) {
				rowClass = ' qb_board_top_row';
			} else if (i < 9) {
				rowClass = ' qb_board_bottom_row';
			}

			grids += '<div class="qb_board_grid' +
				colorClass + rowClass +
				'" style="width: ' + (4*bs) +
				'px; height: ' + (4*bs) +
				'px; top: ' + (5*bs*(8-Math.floor(i/9))) +
				'px; left: ' + (5*bs*(i%9)) +
				'px;"></div>';

			grids2 += '<div class="qb_board_grid2" style="width: ' +
				(4*bs) + 'px; height: ' + (4*bs) +
				'px; top: ' + (5*bs*(8-Math.floor(i/9))) +
				'px; left: ' + (5*bs*(i%9)) +
				'px;"></div>';
		}

		var hSpaces = '';
		var vSpaces = '';
		var whWalls = '';
		var wvWalls = '';
		var bhWalls = '';
		var bvWalls = '';
		for(i=0; i<64; i++){
			hSpaces += '<div class="qb_board_space qb_board_hspace" style="width: '+(4*bs)+'px; height: '+(bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10))+4*bs)+'px; left: '+(5*bs*(i%8))+'px;"></div>';
			vSpaces += '<div class="qb_board_space qb_board_vspace" style="width: '+(bs)+'px; height: '+(4*bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10))+5*bs)+'px; left: '+(5*bs*(i%8)+4*bs)+'px;"></div>';
			whWalls += '<div class="qb_wall qb_wwall qb_hwall" style="width: '+(9*bs)+'px; height: '+(bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10))+4*bs)+'px; left: '+(5*bs*(i%8))+'px; opacity: 0; -webkit-transform: scale(3); -moz-transform: scale(3); -ms-transform: scale(3); -o-transform: scale(3); transform: scale(3);"></div>';
			wvWalls += '<div class="qb_wall qb_wwall qb_vwall" style="width: '+(bs)+'px; height: '+(9*bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10)))+'px; left: '+(5*bs*(i%8)+4*bs)+'px; opacity: 0; -webkit-transform: scale(3); -moz-transform: scale(3); -ms-transform: scale(3); -o-transform: scale(3); transform: scale(3);"></div>';
			bhWalls += '<div class="qb_wall qb_bwall qb_hwall" style="width: '+(9*bs)+'px; height: '+(bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10))+4*bs)+'px; left: '+(5*bs*(i%8))+'px; opacity: 0; -webkit-transform: scale(3); -moz-transform: scale(3); -ms-transform: scale(3); -o-transform: scale(3); transform: scale(3);"></div>';
			bvWalls += '<div class="qb_wall qb_bwall qb_vwall" style="width: '+(bs)+'px; height: '+(9*bs)+'px; top: '+(5*bs*(7-parseInt(i/8, 10)))+'px; left: '+(5*bs*(i%8)+4*bs)+'px; opacity: 0; -webkit-transform: scale(3); -moz-transform: scale(3); -ms-transform: scale(3); -o-transform: scale(3); transform: scale(3);"></div>';
		}

		var xChars = '';
		var yChars = '';
		for(i=0; i<9; i++){
			xChars += '<div class="qb_char qb_xchar" style="width: '+(2*bs)+'px; height: '+(2*bs)+'px; top: '+(49*bs)+'px; left: '+(5*bs*i+5*bs)+'px; font-size: '+(2*bs)+'px;">'+(aichars.charAt(i))+'</div>';
			yChars += '<div class="qb_char qb_xchar" style="width: '+(2*bs)+'px; height: '+(2*bs)+'px; top: '+(5*bs*i+5*bs)+'px; left: '+(bs)+'px; font-size: '+(2*bs)+'px;">'+(9-i)+'</div>';
		}

		var allTags = '\
			<div class="qb_gameboard" style="width: '+(52*bs)+'px; height: '+(52*bs)+'px;">\
				'+ xChars + yChars +'\
				<div class ="qb_inner_gameboard" style="width: '+(44*bs)+'px; height: '+(44*bs)+'px; top: '+(4*bs)+'px; left: '+(4*bs)+'px;">\
					'+ grids +'\
					<div class="qb_piece qb_piece_white" style="width: '+(4*bs-2*tMargin)+'px; height: '+(4*bs-2*tMargin)+'px; top: '+(40*bs+tMargin)+'px; left: '+(20*bs+tMargin)+'px;"></div>\
					<div class="qb_piece qb_piece_black" style="width: '+(4*bs-2*tMargin)+'px; height: '+(4*bs-2*tMargin)+'px; top: '+(tMargin)+'px; left: '+(20*bs+tMargin)+'px;"></div>\
					'+ whWalls + wvWalls + bhWalls + bvWalls +'\
					<div class="qb_piece qb_piece_white2" style="width: '+(4*bs-2*tMargin)+'px; height: '+(4*bs-2*tMargin)+'px; top: '+(0)+'px; left: '+(0)+'px; display: none;"></div>\
					<div class="qb_piece qb_piece_black2" style="width: '+(4*bs-2*tMargin)+'px; height: '+(4*bs-2*tMargin)+'px; top: '+(0)+'px; left: '+(0)+'px; display: none;"></div>\
					<div class="qb_wall qb_wwall2 qb_hwall" style="display: none; width: '+(9*bs)+'px; height: '+(bs)+'px; top: '+(0)+'px; left: '+(0)+'px;"></div>\
					<div class="qb_wall qb_wwall2 qb_vwall" style="display: none; width: '+(bs)+'px; height: '+(9*bs)+'px; top: '+(0)+'px; left: '+(0)+'px;"></div>\
					<div class="qb_wall qb_bwall2 qb_hwall" style="display: none; width: '+(9*bs)+'px; height: '+(bs)+'px; top: '+(0)+'px; left: '+(0)+'px;"></div>\
					<div class="qb_wall qb_bwall2 qb_vwall" style="display: none; width: '+(bs)+'px; height: '+(9*bs)+'px; top: '+(0)+'px; left: '+(0)+'px;"></div>\
					'+ grids2 + hSpaces + vSpaces +'\
				</div>\
			</div>\
			<div class="qb_infobar" style="width: '+(52*bs)+'px; height: '+(5*bs)+'px; top: '+(52*bs)+'px; left: '+(0)+'px; border-bottom-width: '+(parseInt(bs/3, 10))+'px;">\
				<div class="qb_info_text qb_info_turn" style="width: '+(6*bs)+'px; height: '+(3*bs)+'px; top: '+(34)+'%; left: '+(6*bs)+'px; font-size: '+(2*bs)+'px;">TURN</div>\
				<div class="qb_info_text_num qb_info_turn_num" style="width: '+(6*bs)+'px; height: '+(4*bs)+'px; top: '+(bs)+'px; left: '+(12*bs)+'px; font-size: '+(3*bs)+'px;">1</div>\
				<div class="qb_info_text qb_info_white" style="width: '+(8*bs)+'px; height: '+(3*bs)+'px; top: '+(34)+'%; left: '+(20*bs)+'px; font-size: '+(2*bs)+'px;">WHITE</div>\
<div class="qb_info_text_num qb_info_white_num" style="width: '+(5*bs)+'px; height: '+(4*bs)+'px; top: '+(bs)+'px; left: '+(28*bs)+'px;"> '+ createWallCountBoxes() +'\
</div>\
				<div class="qb_info_text qb_info_black" style="width: '+(8*bs)+'px; height: '+(3*bs)+'px; top: '+(34)+'%; left: '+(34*bs)+'px; font-size: '+(2*bs)+'px;">BLACK</div>\
<div class="qb_info_text_num qb_info_black_num" style="width: '+(5*bs)+'px; height: '+(4*bs)+'px; top: '+(bs)+'px; left: '+(42*bs)+'px;">\
    '+ createWallCountBoxes() +'\
</div>\
				<div class="qb_path_distance qb_info_white_distance" style="position: absolute; width: '+(12*bs)+'px; height: '+(1.5*bs)+'px; top: '+(3.4*bs)+'px; left: '+(20*bs)+'px; font-size: '+(1.2*bs)+'px;">0 steps</div>\
				<div class="qb_path_distance qb_info_black_distance" style="position: absolute; width: '+(12*bs)+'px; height: '+(1.5*bs)+'px; top: '+(3.4*bs)+'px; left: '+(34*bs)+'px; font-size: '+(1.2*bs)+'px;">0 steps</div>\
			</div>\
			<div class="qb_controlpanel" style="width: '+(10*bs)+'px; height: '+(62*bs)+'px; top: '+(0)+'px; left: '+(52*bs)+'px;">\
				<button class="qb_control_button qb_b_back" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(4*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">BACK</button>\
				<button class="qb_control_button qb_b_next" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(9*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">NEXT</button>\
				<button class="qb_control_button qb_b_reset" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(14*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">RESET</button>\
				<button class="qb_control_button qb_b_inverse" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(19*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">INV</button>\
				<button class="qb_control_button qb_b_lastmove" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(24*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">LM</button>\
				<button class="qb_control_button qb_b_gray" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(29*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">WALL</button>\
				<button class="qb_control_button qb_b_snap" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(34*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">SNAP</button>\
				<button class="qb_control_button qb_b_record" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(39*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">REC</button>\
				<button class="qb_control_button qb_b_input" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(44*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">INPUT</button>\
				<button class="qb_control_button qb_b_path" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(49*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">PATH</button>\
				<button class="qb_control_button qb_cb_cover qb_b_back_c" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(4*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">BACK</button>\
				<button class="qb_control_button qb_cb_cover qb_b_next_c" style="width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(9*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">NEXT</button>\
				<button class="qb_control_button qb_cb_cover qb_b_reset_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(14*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">RESET</button>\
				<button class="qb_control_button qb_cb_cover qb_b_inverse_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(19*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">INV</button>\
				<button class="qb_control_button qb_cb_cover qb_b_lastmove_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(24*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">LM</button>\
				<button class="qb_control_button qb_cb_cover qb_b_gray_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(29*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">WALL</button>\
				<button class="qb_control_button qb_cb_cover qb_b_snap_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(34*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">SNAP</button>\
				<button class="qb_control_button qb_cb_cover qb_b_record_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(39*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">REC</button>\
				<button class="qb_control_button qb_cb_cover qb_b_input_c" style="display: none; width: '+(8*bs)+'px; height: '+(4*bs)+'px; top: '+(44*bs)+'px; left: '+(2*bs)+'px; font-size: '+(parseInt((5*bs)/3, 10))+'px;">INPUT</button>\
			</div>\
			<div class="qb_textfield" style="width: '+(52*bs)+'px; height: '+(5*bs)+'px; top: '+(59*bs)+'px; left: '+(0)+'px;">\
				<textarea wrap="soft" class="qb_textarea" style="width: '+(52*bs-2*parseInt(bs/2, 10)-2)+'px; height: '+(5*bs-2*parseInt(bs/2, 10)-2)+'px; top: '+(0)+'px; left: '+(0)+'px; padding: '+(parseInt(bs/2, 10))+'px;"></textarea>\
			</div>\
		';

		$(el).css({
			width: 62*bs,
			height: 64*bs
		}).append(allTags);
	}

	function adjustAllEvents(el, bs, qbObj) {
		var t = $(el);
		var tMargin = parseInt(bs/3, 10);

		adjustGBEvents(el, bs, qbObj);

		t.find('.qb_b_back').on('click', function(){
			toBTbyBACK(el, bs, qbObj);
		});
		t.find('.qb_b_next').on('click', function(){
			toNTbyNEXT(el, bs, qbObj);
		});
		t.find('.qb_b_reset').on('click', function(){
			var targetLM;
			//highlight
			if((qbObj.state.lastmove.pw !== null) && (qbObj.highlight === true)){
				targetLM = seekHLTarget(el, qbObj);
				highlightOff(targetLM, bs);
			}

			//piece
			t.find('.qb_piece_white').css({
				top: 40*bs+tMargin + 'px',
				left: 20*bs+tMargin + 'px'
			});
			t.find('.qb_piece_black').css({
				top: tMargin + 'px',
				left: 20*bs+tMargin + 'px'
			});

			//wall
			t.find('.qb_wwall, .qb_bwall').css({
				'opacity': '0',
				'-webkit-transform': 'scale(3)',
				'-moz-transform': 'scale(3)',
				'-ms-transform': 'scale(3)',
				'-o-transform': 'scale(3)',
				'transform': 'scale(3)'
			});

			//infobar
			t.find('.qb_info_turn_num').html('1');
updateWallCount(t, '.qb_info_white_num', 10);
updateWallCount(t, '.qb_info_black_num', 10);
			//control pannel
			t.find('.qb_b_back_c').css('display', 'block');
			t.find('.qb_b_next_c').css('display', 'block');
			//rec end
			if(qbObj.recMode){
				qbObj.recMode = false;
				t.find('.qb_b_record').removeClass('qb_b_record_on');
				t.find('.qb_b_back_c').css('display', 'none');
				if(qbObj.record.currentNum - qbObj.record.recStartNum > 0){
					t.find('.qb_b_back_c').css('display', 'none');
				}
			}

			//data reset and restart
			resetqbObj(qbObj);
			adjustGBEvents(el, bs, qbObj);
		});

		t.find('.qb_b_inverse').on('click', function(){
			if(qbObj.inv === false){
				t.find('.qb_gameboard').addClass('qb_boardInversed');
				t.find('.qb_char').addClass('qb_boardInversed');
				qbObj.inv = true;
			} else {
				t.find('.qb_gameboard').removeClass('qb_boardInversed');
				t.find('.qb_char').removeClass('qb_boardInversed');
				qbObj.inv = false;
			}
		});

		t.find('.qb_b_lastmove').on('click', function(){
			if(qbObj.state.lastmove.pw === null){
				qbObj.highlight = !(qbObj.highlight);
				return;
			}

			var targetPW = seekHLTarget(el, qbObj);

			if(qbObj.highlight === false){
				highlightOn(targetPW, bs);
				qbObj.highlight = true;
			} else {
				highlightOff(targetPW, bs);
				qbObj.highlight = false;
			}
		}).trigger('click');

		t.find('.qb_b_gray').on('click', function(){
			if(qbObj.gray === true){
				t.find('.qb_wwall, .qb_bwall').addClass('qb_gwall');
				t.find('.qb_wwall2, .qb_bwall2').addClass('qb_gwall2');
				qbObj.gray = false;
			} else {
				t.find('.qb_wwall, .qb_bwall').removeClass('qb_gwall');
				t.find('.qb_wwall2, .qb_bwall2').removeClass('qb_gwall2');
				qbObj.gray = true;
			}		
		}).trigger('click');

		t.find('.qb_b_snap').on('click', function(){
			var qbCode = base64Encode(el, qbObj);
			t.find('.qb_textarea').val(qbCode);
		});

		t.find('.qb_b_record').on('click', function(){
			var i;
			if(qbObj.recMode === false){
				//rec start!
				if(qbObj.hasState === false){
					qbObj.rState.hasState = false;
				} else {
					qbObj.rState.hasState = true;
					qbObj.rState.wPiece = qbObj.state.wPiece;
					qbObj.rState.bPiece = qbObj.state.bPiece;
					qbObj.rState.whWallNum = 0;
					qbObj.rState.wvWallNum = 0;
					qbObj.rState.bhWallNum = 0;
					qbObj.rState.bvWallNum = 0;
					for(i=0; i<64; i++){
						if(qbObj.state.hSpaces[i]){
							if(t.find('.qb_hwall.qb_wwall').eq(i).css('opacity') === '1'){
								qbObj.rState.whWalls[qbObj.rState.whWallNum] = i;
								qbObj.rState.whWallNum += 1;
							} else {
								qbObj.rState.bhWalls[qbObj.rState.bhWallNum] = i;
								qbObj.rState.bhWallNum += 1;
							}
						}
						if(qbObj.state.vSpaces[i]){
							if(t.find('.qb_vwall.qb_wwall').eq(i).css('opacity') === '1'){
								qbObj.rState.wvWalls[qbObj.rState.wvWallNum] = i;
								qbObj.rState.wvWallNum += 1;
							} else {
								qbObj.rState.bvWalls[qbObj.rState.bvWallNum] = i;
								qbObj.rState.bvWallNum += 1;
							}
						}
					}
					qbObj.rState.lastmove.wb = qbObj.state.lastmove.wb;
					qbObj.rState.lastmove.pw = qbObj.state.lastmove.pw;
					qbObj.rState.lastmove.place = qbObj.state.lastmove.place;
					qbObj.rState.turnNum = qbObj.state.turnNum;
				}
				qbObj.record.recStartNum = qbObj.record.currentNum;

				qbObj.recMode = true;
				$(this).addClass('qb_b_record_on');
				t.find('.qb_b_back_c').css('display', 'block');
			} else {
				//rec end!
				if(qbObj.record.currentNum - qbObj.record.recStartNum > 0){
					var qbCode = base64Encode(el, qbObj);
					t.find('.qb_textarea').val(qbCode);
					t.find('.qb_b_back_c').css('display', 'none');
				}

				qbObj.recMode = false;
				$(this).removeClass('qb_b_record_on');
			}
		});

		t.find('.qb_b_input').on('click', function(){
			var qbCode = t.find('.qb_textarea').val();
			if(!(qbCode)){
				return;
			}

			var i, targetLM;
			var jqObjs = [];
			var jqObjNum = 0;

			sameLM = {};
			sameLM.pw = qbObj.state.lastmove.pw;
			sameLM.wb = qbObj.state.lastmove.wb;
			sameLM.place = qbObj.state.lastmove.place;
			t.find('.qb_b_reset').trigger('click');
			base64Decode(qbObj, qbCode);

			//piece
			t.find('.qb_piece_white').css({
				top: 5*bs*(8-parseInt(qbObj.state.wPiece/9, 10)) + tMargin +'px',
				left: 5*bs*(qbObj.state.wPiece%9) + tMargin +'px'
			});
			t.find('.qb_piece_black').css({
				top: 5*bs*(8-parseInt(qbObj.state.bPiece/9, 10)) + tMargin +'px',
				left: 5*bs*(qbObj.state.bPiece%9) + tMargin +'px'
			});

			//wall
			for(i=0; i<qbObj.state.whWallNum; i++){
				jqObjs[jqObjNum] = t.find('.qb_wwall.qb_hwall').eq(qbObj.fState.whWalls[i]);
				jqObjNum += 1;
			}
			for(i=0; i<qbObj.state.wvWallNum; i++){
				jqObjs[jqObjNum] = t.find('.qb_wwall.qb_vwall').eq(qbObj.fState.wvWalls[i])
				jqObjNum += 1;
			}
			for(i=0; i<qbObj.state.bhWallNum; i++){
				jqObjs[jqObjNum] = t.find('.qb_bwall.qb_hwall').eq(qbObj.fState.bhWalls[i])
				jqObjNum += 1;
			}
			for(i=0; i<qbObj.state.bvWallNum; i++){
				jqObjs[jqObjNum] = t.find('.qb_bwall.qb_vwall').eq(qbObj.fState.bvWalls[i])
				jqObjNum += 1;
			}

			for(i=0; i<jqObjNum; i++){
				jqObjs[i].css({
						'opacity': '1',
						'-webkit-transform': 'scale(1)',
						'-moz-transform': 'scale(1)',
						'-ms-transform': 'scale(1)',
						'-o-transform': 'scale(1)',
						'transform': 'scale(1)'
				});
			}

			//highlight
			if((qbObj.state.lastmove.pw !== null) && (qbObj.highlight === true)){
				targetLM = seekHLTarget(el, qbObj);
				highlightOn(targetLM, bs);
			}

			//infobar
			t.find('.qb_info_turn_num').html(qbObj.state.turnNum);
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);

updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);

			//control pannel
			t.find('.qb_b_back_c').css('display', 'block');
			if(qbObj.hasRecord){
				t.find('.qb_b_next_c').css('display', 'none');
			} else {
				t.find('.qb_b_next_c').css('display', 'block');
			}

			//restart
			adjustGBEvents(el, bs, qbObj);
		});
	
		// PATH button: show or hide shortest-path highlights.
		t.find('.qb_b_path').on('click', function(){

			qbObj.showPath = !qbObj.showPath;

			// Refresh the path display.
			updatePathDistances(el, qbObj);

			// Change the button text.
			$(this).text(qbObj.showPath ? 'PATH' : 'PATH');

		});
	}
		
	// ========================================
	// QUORIDOR SHORTEST PATH CALCULATOR
	// ========================================

	// Finds the shortest path from a starting square
	// to any square in the specified goal row.
	//
	// startPlace: current pawn position (0-80)
	// goalRow:    8 for White, 0 for Black
	// hSpaces:    existing horizontal wall array
	// vSpaces:    existing vertical wall array
	//
	// The opponent's pawn is intentionally ignored.

	function shortestPathToRow(startPlace, goalRow, hSpaces, vSpaces){

		var distances = [];
		var previous = []; // Remembers the square we came from.
		var queue = [];
		var queueIndex = 0;

		var i;

		// Initialize all distances to -1.
		// -1 means that the square has not been visited.
		for(i = 0; i < 81; i++){
			distances[i] = -1;
			previous[i] = -1;
		}

		// Start BFS from the pawn's current position.
		distances[startPlace] = 0;
		previous[startPlace] = -1;
		queue.push(startPlace);

		// Process the queue until a goal square is found
		// or there are no more reachable squares.
		while(queueIndex < queue.length){

			var current = queue[queueIndex];
			queueIndex++;

			var x = current % 9;
			var y = Math.floor(current / 9);

			var nextDistance = distances[current] + 1;

			// Reached the goal row.
			if(y === goalRow){
				
				// Reconstruct the shortest path by tracing
				// backward from the goal to the starting square.
				var path = [];
				var step = current;

				while(step !== -1){
					path.unshift(step);
					step = previous[step];
				}

				return {
					distance: distances[current],
					path: path
				};
			}

			var next;

			// --------------------------------
			// MOVE UP
			// --------------------------------
			if(y < 8){

				var blockedUp = false;
				var hUp = y * 8;

				// Check the horizontal wall segments
				// covering the edge above this square.
				if(x > 0 && hSpaces[hUp + x - 1] === true){
					blockedUp = true;
				}

				if(x < 8 && hSpaces[hUp + x] === true){
					blockedUp = true;
				}

				if(!blockedUp){

					next = current + 9;

					if(distances[next] === -1){
						distances[next] = nextDistance;
						previous[next] = current; // Remember the square before this one.
						queue.push(next);
					}
				}
			}

			// --------------------------------
			// MOVE DOWN
			// --------------------------------
			if(y > 0){

				var blockedDown = false;
				var hDown = (y - 1) * 8;

				// Check the horizontal wall segments
				// covering the edge below this square.
				if(x > 0 && hSpaces[hDown + x - 1] === true){
					blockedDown = true;
				}

				if(x < 8 && hSpaces[hDown + x] === true){
					blockedDown = true;
				}

				if(!blockedDown){

					next = current - 9;

					if(distances[next] === -1){
						distances[next] = nextDistance;
						previous[next] = current; // Remember the square before this one.
						queue.push(next);
					}
				}
			}

			// --------------------------------
			// MOVE RIGHT
			// --------------------------------
			if(x < 8){

				var blockedRight = false;

				// A vertical wall can block this edge
				// from either the current row or the row above.
				if(vSpaces[y * 8 + x] === true){
					blockedRight = true;
				}

				if(y > 0 && vSpaces[(y - 1) * 8 + x] === true){
					blockedRight = true;
				}

				if(!blockedRight){

					next = current + 1;

					if(distances[next] === -1){
						distances[next] = nextDistance;
						previous[next] = current; // Remember the square before this one.
						queue.push(next);
					}
				}
			}

			// --------------------------------
			// MOVE LEFT
			// --------------------------------
			if(x > 0){

				var blockedLeft = false;

				// Check the vertical wall segments
				// covering the edge to the left.
				if(vSpaces[y * 8 + x - 1] === true){
					blockedLeft = true;
				}

				if(y > 0 && vSpaces[(y - 1) * 8 + x - 1] === true){
					blockedLeft = true;
				}

				if(!blockedLeft){

					next = current - 1;

					if(distances[next] === -1){
						distances[next] = nextDistance;
						previous[next] = current; // Remember the square before this one.
						queue.push(next);
					}
				}
			}
		}

		// No reachable square in the goal row.
		return {
			distance: -1,
			path: []
		};
	}


	// ========================================
	// DISPLAY SHORTEST PATHS ON THE BOARD
	// ========================================

	function showShortestPaths(el, whitePath, blackPath, qbObj){
		
		
		var squares = $(el).find('.qb_board_grid2');

		// Always clear the previous highlights first.
		squares.removeClass(
			'qb_shortest_path_white qb_shortest_path_black'
		);

		// Stop here if the user has hidden the paths.
		if(qbObj.showPath === false){
			return;
		}
		
		var t = $(el);

		// Get all 81 board squares.
		var squares = t.find('.qb_board_grid2');

		// Remove previous path highlights.
		squares.removeClass(
			'qb_shortest_path_white qb_shortest_path_black'
		);

		// Highlight White's shortest path.
		$.each(whitePath.path, function(i, square){

			squares.eq(square).addClass('qb_shortest_path_white');

		});

		// Highlight Black's shortest path.
		$.each(blackPath.path, function(i, square){

			squares.eq(square).addClass('qb_shortest_path_black');
		});
		
		
	}

	// ========================================
	// UPDATE DISTANCE DISPLAYS
	// ========================================

	function updatePathDistances(el, qbObj){

		var t = $(el);

		// Calculate White's shortest path to row 8.
		var whitePath = shortestPathToRow(
			qbObj.state.wPiece,
			8,
			qbObj.state.hSpaces,
			qbObj.state.vSpaces
		);

		// Calculate Black's shortest path to row 0.
		var blackPath = shortestPathToRow(
			qbObj.state.bPiece,
			0,
			qbObj.state.hSpaces,
			qbObj.state.vSpaces
		);

		// Get the number of steps.
		var whiteDistance = whitePath.distance;
		var blackDistance = blackPath.distance;

		// Display both paths on the board.
		showShortestPaths(el, whitePath, blackPath, qbObj);

		// Update White's display.
		var $dist = t.find('.qb_info_white_distance');

		if (whiteDistance === -1) {
			$dist.text('No path').addClass('qb_no_path');
		} else if (whiteDistance === 1) {
			$dist.text('1 step').removeClass('qb_no_path');
		} else {
			$dist.text(whiteDistance + ' steps').removeClass('qb_no_path');
		}

		var $dist = t.find('.qb_info_black_distance');
		
		
		// Update Black's display.
		if(blackDistance === -1){
			$dist.text('No path').addClass('qb_no_path');
		} else if(blackDistance === 1){
			$dist.text('1 step').removeClass('qb_no_path');
		} else {
			$dist.text(blackDistance + ' steps').removeClass('qb_no_path');
		}
	}

	function adjustGBEvents(el, bs, qbObj){
		var t = $(el);
		
		// Update shortest paths whenever the board changes.
		updatePathDistances(el, qbObj);
	
		var hs = t.find('.qb_board_hspace');
		var vs = t.find('.qb_board_vspace');
		var g = t.find('.qb_board_grid2');
		
		var i;
		var movableNums = [];
		var tMargin = parseInt(bs/3, 10);
		var turnP, turnWH, turnWV, pWallX, pWallY, wFlag;

		if((qbObj.state.lastmove.wb === null) || (qbObj.state.lastmove.wb === 1)){
			//white turn
			turnP = t.find('.qb_piece_white2');
			turnWH = t.find('.qb_wwall2.qb_hwall');
			turnWV = t.find('.qb_wwall2.qb_vwall');
			if((qbObj.state.whWallNum + qbObj.state.wvWallNum) < 10){
				wFlag = false;
			} else {
				wFlag = true;
			}
		} else {
			//black turn
			turnP = t.find('.qb_piece_black2');
			turnWH = t.find('.qb_bwall2.qb_hwall');
			turnWV = t.find('.qb_bwall2.qb_vwall');
			if((qbObj.state.bhWallNum + qbObj.state.bvWallNum) < 10){
				wFlag = false;
			} else {
				wFlag = true;
			}
		}

		//pieces adjust
		g.off();
		calMovableNums(qbObj, movableNums);

		for(i=0; i<movableNums.length; i++){
			g.eq(movableNums[i]).on({
				mouseenter: function(){
					var myNum = g.index(this);
					turnP.css({
						display: 'block',
						top: (5*bs*(8-parseInt(myNum/9, 10))+tMargin)+'px',
						left: (5*bs*(myNum%9)+tMargin)+'px'
					});
				},
				mouseleave: function(){
					turnP.css('display', 'none');
				},
				click: function(){
					turnP.css('display', 'none');
					var aMove = {};
					aMove.pw = 0;
					aMove.place = g.index(this);
					toNextTurn(el, bs, qbObj, aMove);
				}
			});
		}

		//walls adjust
		hs.off();
		vs.off();
		if(wFlag){
			return;
		}

		hs.on({
			mouseenter: function(){
				var idx = hs.index(this);
				turnWH.css({
					display: 'block',
					top: (5*bs*(7-parseInt(idx/8, 10))+4*bs)+'px',
					left: (5*bs*(idx%8))+'px'
				});
			},
			mouseleave: function(){
				turnWH.css('display', 'none');
			},
			click: function(){
				turnWH.css('display', 'none');
				var aMove = {};
				aMove.pw = 1;
				aMove.hv = 0;
				aMove.place = hs.index(this);
				toNextTurn(el, bs, qbObj, aMove);
			}
		});

		vs.on({
			mouseenter: function(){
				var idx = vs.index(this);
				turnWV.css({
					display: 'block',
					top: (5*bs*(7-parseInt(idx/8, 10)))+'px',
					left: (5*bs*(idx%8)+4*bs)+'px'
				});
			},
			mouseleave: function(){
				turnWV.css('display', 'none');
			},
			click: function(){
				turnWV.css('display', 'none');
				var aMove = {};
				aMove.pw = 1;
				aMove.hv = 1;
				aMove.place = vs.index(this);
				toNextTurn(el, bs, qbObj, aMove);
			}
		});

		for(i=0; i<64; i++){
			pWallX = i%8;
			pWallY = parseInt(i/8, 10);
			if(qbObj.state.hSpaces[i] === true){
				if(pWallX === 0){
					hs.eq(i+1).off();
				} else if(pWallX === 7){
					hs.eq(i-1).off();
				} else {
					hs.eq(i+1).off();
					hs.eq(i-1).off();
				}
				hs.eq(i).off();
				vs.eq(i).off();
			}
			if(qbObj.state.vSpaces[i] === true){
				if(pWallY === 0){
					vs.eq(i+8).off();
				} else if(pWallY === 7){
					vs.eq(i-8).off();
				} else {
					vs.eq(i+8).off();
					vs.eq(i-8).off();
				}
				vs.eq(i).off();
				hs.eq(i).off();
			}
		}
	}

	function toNextTurn(el, bs, qbObj, aMove){
		var t = $(el);
		var tMargin = parseInt(bs/3, 10);
		var moveTurn;
		var wallWBHV;
		var pieceWB;
		var targetLM;

		if((qbObj.state.lastmove.wb === null) || (qbObj.state.lastmove.wb === 1)){
			//white turn
			moveTurn = 0;
		} else {
			//black turn
			moveTurn = 1;
		}

		if((qbObj.state.lastmove.pw !== null) && (qbObj.highlight === true)){
			targetLM = seekHLTarget(el, qbObj);
			highlightOff(targetLM, bs);
		}

		qbObj.record.currentNum += 1;
		qbObj.record.moveNum = qbObj.record.currentNum;
		qbObj.record.moves[qbObj.record.currentNum-1] = {};
		qbObj.record.moves[qbObj.record.currentNum-1].wb = moveTurn;
		qbObj.record.moves[qbObj.record.currentNum-1].pw = aMove.pw;
		qbObj.record.moves[qbObj.record.currentNum-1].place = aMove.place;

		if(aMove.pw === 0){
			//piece
			if(moveTurn === 0){
				pieceWB = t.find('.qb_piece_white');
				qbObj.record.moves[qbObj.record.currentNum-1].backPlace = qbObj.state.wPiece;
				qbObj.state.wPiece = aMove.place;
			} else {
				pieceWB = t.find('.qb_piece_black');
				qbObj.record.moves[qbObj.record.currentNum-1].backPlace = qbObj.state.bPiece;
				qbObj.state.bPiece = aMove.place;
			}
			pieceWB.css({
				top: 5*bs*(8-parseInt(aMove.place/9, 10)) + tMargin +'px',
				left: 5*bs*(aMove.place%9) + tMargin +'px'
			});
		} else {
			//wall
			if((moveTurn === 0) && (aMove.hv === 0)){
				wallWBHV = t.find('.qb_wwall.qb_hwall');
				qbObj.state.whWallNum += 1;
				qbObj.state.hSpaces[aMove.place] = true;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((moveTurn === 0) && (aMove.hv === 1)){
				wallWBHV = t.find('.qb_wwall.qb_vwall');
				qbObj.state.wvWallNum += 1;
				qbObj.state.vSpaces[aMove.place] = true;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((moveTurn === 1) && (aMove.hv === 0)){
				wallWBHV = t.find('.qb_bwall.qb_hwall');
				qbObj.state.bhWallNum += 1;
				qbObj.state.hSpaces[aMove.place] = true;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			} else if((moveTurn === 1) && (aMove.hv === 1)){
				wallWBHV = t.find('.qb_bwall.qb_vwall');
				qbObj.state.bvWallNum += 1;
				qbObj.state.vSpaces[aMove.place] = true;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			}
			qbObj.record.moves[qbObj.record.currentNum-1].hv = aMove.hv;
			wallWBHV.eq(aMove.place).css({
				'opacity': '1',
				'-webkit-transform': 'scale(1)',
				'-moz-transform': 'scale(1)',
				'-ms-transform': 'scale(1)',
				'-o-transform': 'scale(1)',
				'transform': 'scale(1)'
			});
		}

		qbObj.hasState = true;
		qbObj.hasRecord = true;

		qbObj.state.lastmove.wb = moveTurn;
		qbObj.state.lastmove.pw = aMove.pw;
		qbObj.state.lastmove.place = aMove.place;

		if(qbObj.highlight === true){
			targetLM = seekHLTarget(el, qbObj);
			highlightOn(targetLM, bs);
		}

		qbObj.state.turnNum += 1;
		t.find('.qb_info_turn_num').html(qbObj.state.turnNum);

		if(qbObj.recMode === false){
			t.find('.qb_b_back_c').css('display', 'none');
		}
		t.find('.qb_b_next_c').css('display', 'block');

		adjustGBEvents(el, bs, qbObj);
	}

	function toBTbyBACK(el, bs, qbObj){
		var t = $(el);

		var tMargin = parseInt(bs/3, 10);
		var wallWBHV;
		var pieceWB;
		var targetLM;

		if(qbObj.highlight === true){
			targetLM = seekHLTarget(el, qbObj);
			highlightOff(targetLM, bs);
		}

		if(qbObj.record.moves[qbObj.record.currentNum-1].pw === 0){
			//piece
			if(qbObj.state.lastmove.wb === 0){
				pieceWB = t.find('.qb_piece_white');
				qbObj.state.wPiece = qbObj.record.moves[qbObj.record.currentNum-1].backPlace;
			} else {
				pieceWB = t.find('.qb_piece_black');
				qbObj.state.bPiece = qbObj.record.moves[qbObj.record.currentNum-1].backPlace;
			}
			pieceWB.css({
				top: 5*bs*(8-parseInt(qbObj.record.moves[qbObj.record.currentNum-1].backPlace/9, 10)) + tMargin +'px',
				left: 5*bs*(qbObj.record.moves[qbObj.record.currentNum-1].backPlace%9) + tMargin +'px'
			});
		} else {
			//wall
			if((qbObj.state.lastmove.wb === 0) && (qbObj.record.moves[qbObj.record.currentNum-1].hv === 0)){
				wallWBHV = t.find('.qb_wwall.qb_hwall');
				qbObj.state.whWallNum -= 1;
				qbObj.state.hSpaces[qbObj.record.moves[qbObj.record.currentNum-1].place] = false;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((qbObj.state.lastmove.wb === 0) && (qbObj.record.moves[qbObj.record.currentNum-1].hv === 1)){
				wallWBHV = t.find('.qb_wwall.qb_vwall');
				qbObj.state.wvWallNum -= 1;
				qbObj.state.vSpaces[qbObj.record.moves[qbObj.record.currentNum-1].place] = false;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((qbObj.state.lastmove.wb === 1) && (qbObj.record.moves[qbObj.record.currentNum-1].hv === 0)){
				wallWBHV = t.find('.qb_bwall.qb_hwall');
				qbObj.state.bhWallNum -= 1;
				qbObj.state.hSpaces[qbObj.record.moves[qbObj.record.currentNum-1].place] = false;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			} else if((qbObj.state.lastmove.wb === 1) && (qbObj.record.moves[qbObj.record.currentNum-1].hv === 1)){
				wallWBHV = t.find('.qb_bwall.qb_vwall');
				qbObj.state.bvWallNum -= 1;
				qbObj.state.vSpaces[qbObj.record.moves[qbObj.record.currentNum-1].place] = false;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			}
			wallWBHV.eq(qbObj.record.moves[qbObj.record.currentNum-1].place).css({
				'opacity': '0',
				'-webkit-transform': 'scale(3)',
				'-moz-transform': 'scale(3)',
				'-ms-transform': 'scale(3)',
				'-o-transform': 'scale(3)',
				'transform': 'scale(3)'
			});
		}

		if(qbObj.record.currentNum === 1){
			//cannot back anymore
			t.find('.qb_b_back_c').css('display', 'block');

			if(qbObj.fState.lastmove.wb === null){
				qbObj.state.lastmove.wb = null;
				qbObj.state.lastmove.pw = null;
				qbObj.state.lastmove.place = null;
				qbObj.hasState = false;
			} else {
				qbObj.state.lastmove.wb = qbObj.fState.lastmove.wb;
				qbObj.state.lastmove.pw = qbObj.fState.lastmove.pw;
				qbObj.state.lastmove.place = qbObj.fState.lastmove.place;
				if(qbObj.highlight === true){
					targetLM = seekHLTarget(el, qbObj);
					highlightOn(targetLM, bs);
				}
			}
		} else {
			//can back more
			qbObj.state.lastmove.wb = qbObj.record.moves[qbObj.record.currentNum-2].wb;
			qbObj.state.lastmove.pw = qbObj.record.moves[qbObj.record.currentNum-2].pw;
			qbObj.state.lastmove.place = qbObj.record.moves[qbObj.record.currentNum-2].place;

			if(qbObj.highlight === true){
				targetLM = seekHLTarget(el, qbObj);
				highlightOn(targetLM, bs);
			}
		}

		qbObj.state.turnNum -= 1;
		t.find('.qb_info_turn_num').html(qbObj.state.turnNum);

		qbObj.record.currentNum -= 1;

		t.find('.qb_b_next_c').css('display', 'none');
		adjustGBEvents(el, bs, qbObj);
	}

	function toNTbyNEXT(el, bs, qbObj){
		var t = $(el);

		var tMargin = parseInt(bs/3, 10);
		var wallWBHV;
		var pieceWB;
		var targetLM;

		if((qbObj.state.lastmove.pw !== null) && (qbObj.highlight === true)){
			targetLM = seekHLTarget(el, qbObj);
			highlightOff(targetLM, bs);
		}

		if(qbObj.record.moves[qbObj.record.currentNum].pw === 0){
			//piece
			if(qbObj.record.moves[qbObj.record.currentNum].wb === 0){
				pieceWB = t.find('.qb_piece_white');
				qbObj.state.wPiece = qbObj.record.moves[qbObj.record.currentNum].place;
			} else {
				pieceWB = t.find('.qb_piece_black');
				qbObj.state.bPiece = qbObj.record.moves[qbObj.record.currentNum].place;
			}
			pieceWB.css({
				top: 5*bs*(8-parseInt(qbObj.record.moves[qbObj.record.currentNum].place/9, 10)) + tMargin +'px',
				left: 5*bs*(qbObj.record.moves[qbObj.record.currentNum].place%9) + tMargin +'px'
			});
		} else {
			//wall
			if((qbObj.record.moves[qbObj.record.currentNum].wb === 0) && (qbObj.record.moves[qbObj.record.currentNum].hv === 0)){
				wallWBHV = t.find('.qb_wwall.qb_hwall');
				qbObj.state.whWallNum += 1;
				qbObj.state.hSpaces[qbObj.record.moves[qbObj.record.currentNum].place] = true;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((qbObj.record.moves[qbObj.record.currentNum].wb === 0) && (qbObj.record.moves[qbObj.record.currentNum].hv === 1)){
				wallWBHV = t.find('.qb_wwall.qb_vwall');
				qbObj.state.wvWallNum += 1;
				qbObj.state.vSpaces[qbObj.record.moves[qbObj.record.currentNum].place] = true;
updateWallCount(
    t,
    '.qb_info_white_num',
    10 - (qbObj.state.whWallNum + qbObj.state.wvWallNum)
);
			} else if((qbObj.record.moves[qbObj.record.currentNum].wb === 1) && (qbObj.record.moves[qbObj.record.currentNum].hv === 0)){
				wallWBHV = t.find('.qb_bwall.qb_hwall');
				qbObj.state.bhWallNum += 1;
				qbObj.state.hSpaces[qbObj.record.moves[qbObj.record.currentNum].place] = true;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			} else if((qbObj.record.moves[qbObj.record.currentNum].wb === 1) && (qbObj.record.moves[qbObj.record.currentNum].hv === 1)){
				wallWBHV = t.find('.qb_bwall.qb_vwall');
				qbObj.state.bvWallNum += 1;
				qbObj.state.vSpaces[qbObj.record.moves[qbObj.record.currentNum].place] = true;
updateWallCount(
    t,
    '.qb_info_black_num',
    10 - (qbObj.state.bhWallNum + qbObj.state.bvWallNum)
);
			}
			wallWBHV.eq(qbObj.record.moves[qbObj.record.currentNum].place).css({
				'opacity': '1',
				'-webkit-transform': 'scale(1)',
				'-moz-transform': 'scale(1)',
				'-ms-transform': 'scale(1)',
				'-o-transform': 'scale(1)',
				'transform': 'scale(1)'
			});
		}

		if(qbObj.record.currentNum+1 === qbObj.record.moveNum){
			//cannot next anymore
			t.find('.qb_b_next_c').css('display', 'block');
		}

		qbObj.state.lastmove.wb = qbObj.record.moves[qbObj.record.currentNum].wb;
		qbObj.state.lastmove.pw = qbObj.record.moves[qbObj.record.currentNum].pw;
		qbObj.state.lastmove.place = qbObj.record.moves[qbObj.record.currentNum].place;

		if(qbObj.highlight === true){
			targetLM = seekHLTarget(el, qbObj);
			highlightOn(targetLM, bs);
		}

		qbObj.state.turnNum += 1;
		t.find('.qb_info_turn_num').html(qbObj.state.turnNum);

		qbObj.record.currentNum += 1;

		if(qbObj.recMode === false){
			t.find('.qb_b_back_c').css('display', 'none');
		}
		adjustGBEvents(el, bs, qbObj);
	}

	function calMovableNums(qbObj, movableNums){
		var numslen = 0;
		var myPlace, myPlaceX, myPlaceY, oppoPlace;

		if((qbObj.state.lastmove.wb === null) || (qbObj.state.lastmove.wb === 1)){
			myPlace = qbObj.state.wPiece;
			oppoPlace = qbObj.state.bPiece;
		} else {
			myPlace = qbObj.state.bPiece;
			oppoPlace = qbObj.state.wPiece;
		}

		myPlaceX = myPlace%9;
		myPlaceY = parseInt(myPlace/9, 10);

		//up
		if(myPlaceY !== 8){
			//no the upper end
			if(myPlaceX === 8){
				//the right end
				if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === false){
					//no wall
					if(9*(myPlaceY+1)+myPlaceX === oppoPlace){
						//piece exist
						if((myPlaceY === 7) || (qbObj.state.hSpaces[8*(myPlaceY+1)+myPlaceX-1] === true)){
							//back of oppoPlace is the upper end or wall
							if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY+2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX;
						numslen += 1;
					}
				}
			} else if(myPlaceX === 0) {
				//the left end
				if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === false){
					//no wall
					if(9*(myPlaceY+1)+myPlaceX === oppoPlace){
						//piece exist
						if((myPlaceY === 7) || (qbObj.state.hSpaces[8*(myPlaceY+1)+myPlaceX] === true)){
							//back of oppoPlace is the upper end or wall
							if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY+2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX;
						numslen += 1;
					}
				}
			} else {
				//not the right and left end
				if((qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === false) && (qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === false)){
					//no wall
					if(9*(myPlaceY+1)+myPlaceX === oppoPlace){
						//piece exist
						if(myPlaceY === 7){
							//back of oppoPlace is the upper end
							if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === true){
								//cannot move left
								if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === false){
									//can move right!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
									numslen += 1;
								}
							} else if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === true){
								//cannot move right
								if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === false){
									//can move left!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move right and left!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else if((qbObj.state.hSpaces[8*(myPlaceY+1)+myPlaceX-1] === true) || (qbObj.state.hSpaces[8*(myPlaceY+1)+myPlaceX] === true)){
							//back of oppoPlace is  wall
							if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === true) || (qbObj.state.vSpaces[8*(myPlaceY+1)+myPlaceX-1] === true)){
								//cannot move left
								if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === false) && (qbObj.state.vSpaces[8*(myPlaceY+1)+myPlaceX] === false)){
									//can move right!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
									numslen += 1;
								}
							} else if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === true) || (qbObj.state.vSpaces[8*(myPlaceY+1)+myPlaceX] === true)){
								//cannot move right
								if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === false) && (qbObj.state.vSpaces[8*(myPlaceY+1)+myPlaceX-1] === false)){
									//can move left!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move right and left!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY+2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX;
						numslen += 1;
					}
				}
			}
		}

		//right
		if(myPlaceX !== 8){
			//no the right end
			if(myPlaceY === 8){
				//the upper end
				if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === false){
					//no wall
					if(9*myPlaceY+myPlaceX+1 === oppoPlace){
						//piece exist
						if((myPlaceX === 7) || (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX+1] === true)){
							//back of oppoPlace is the right end or wall
							if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX+2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX+1;
						numslen += 1;
					}
				}
			} else if(myPlaceY === 0) {
				//the lower end
				if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === false){
					//no wall
					if(9*myPlaceY+myPlaceX+1 === oppoPlace){
						//piece exist
						if((myPlaceX === 7) || (qbObj.state.vSpaces[8*myPlaceY+myPlaceX+1] === true)){
							//back of oppoPlace is the right end or wall
							if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX+2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX+1;
						numslen += 1;
					}
				}
			} else {
				//not the upper and lower end
				if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX] === false) && (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === false)){
					//no wall
					if(9*myPlaceY+myPlaceX+1 === oppoPlace){
						//piece exist
						if(myPlaceX === 7){
							//back of oppoPlace is the right end
							if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === true){
								//cannot move up
								if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === false){
									//can move down!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
									numslen += 1;
								}
							} else if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === true){
								//cannot move down
								if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === false){
									//can move up!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
									numslen += 1;
								}
							} else {
								//can move down and up!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
							}
						} else if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX+1] === true) || (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX+1] === true)){
							//back of oppoPlace is  wall
							if((qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === true) || (qbObj.state.hSpaces[8*myPlaceY+myPlaceX+1] === true)){
								//cannot move up
								if((qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === false) && (qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX+1] === false)){
									//can move down!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
									numslen += 1;
								}
							} else if((qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === true) || (qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX+1] === true)){
								//cannot move down
								if((qbObj.state.hSpaces[8*myPlaceY+myPlaceX] === false) && (qbObj.state.hSpaces[8*myPlaceY+myPlaceX+1] === false)){
									//can move up!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
									numslen += 1;
								}
							} else {
								//can move down and up!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX+1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX+2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX+1;
						numslen += 1;
					}
				}
			}
		}

		//down
		if(myPlaceY !== 0){
			//no the lower end
			if(myPlaceX === 8){
				//the right end
				if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
					//no wall
					if(9*(myPlaceY-1)+myPlaceX === oppoPlace){
						//piece exist
						if((myPlaceY === 1) || (qbObj.state.hSpaces[8*(myPlaceY-2)+myPlaceX-1] === true)){
							//back of oppoPlace is the lower end or wall
							if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY-2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX;
						numslen += 1;
					}
				}
			} else if(myPlaceX === 0) {
				//the left end
				if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === false){
					//no wall
					if(9*(myPlaceY-1)+myPlaceX === oppoPlace){
						//piece exist
						if((myPlaceY === 1) || (qbObj.state.hSpaces[8*(myPlaceY-2)+myPlaceX] === true)){
							//back of oppoPlace is the lower end or wall
							if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY-2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX;
						numslen += 1;
					}
				}
			} else {
				//not the right and left end
				if((qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === false) && (qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX] === false)){
					//no wall
					if(9*(myPlaceY-1)+myPlaceX === oppoPlace){
						//piece exist
						if(myPlaceY === 1){
							//back of oppoPlace is the lower end
							if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === true){
								//cannot move left
								if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === false){
									//can move right!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
									numslen += 1;
								}
							} else if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === true){
								//cannot move right
								if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
									//can move left!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move right and left!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
							}
						} else if((qbObj.state.hSpaces[8*(myPlaceY-2)+myPlaceX-1] === true) || (qbObj.state.hSpaces[8*(myPlaceY-2)+myPlaceX] === true)){
							//back of oppoPlace is  wall
							if((qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === true) || (qbObj.state.vSpaces[8*(myPlaceY-2)+myPlaceX-1] === true)){
								//cannot move left
								if((qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === false) && (qbObj.state.vSpaces[8*(myPlaceY-2)+myPlaceX] === false)){
									//can move right!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
									numslen += 1;
								}
							} else if((qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX] === true) || (qbObj.state.vSpaces[8*(myPlaceY-2)+myPlaceX] === true)){
								//cannot move right
								if((qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === false) && (qbObj.state.vSpaces[8*(myPlaceY-2)+myPlaceX-1] === false)){
									//can move left!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move right and left!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX+1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*(myPlaceY-2)+myPlaceX;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX;
						numslen += 1;
					}
				}
			}
		}

		//left
		if(myPlaceX !== 0){
			//no the left end
			if(myPlaceY === 8){
				//the upper end
				if(qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
					//no wall
					if(9*myPlaceY+myPlaceX-1 === oppoPlace){
						//piece exist
						if((myPlaceX === 1) || (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-2] === true)){
							//back of oppoPlace is the left end or wall
							if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX-2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX-1;
						numslen += 1;
					}
				}
			} else if(myPlaceY === 0) {
				//the lower end
				if(qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === false){
					//no wall
					if(9*myPlaceY+myPlaceX-1 === oppoPlace){
						//piece exist
						if((myPlaceX === 1) || (qbObj.state.vSpaces[8*myPlaceY+myPlaceX-2] === true)){
							//back of oppoPlace is the left end or wall
							if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === false){
								//movable!
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX-2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX-1;
						numslen += 1;
					}
				}
			} else {
				//not the upper and lower end
				if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX-1] === false) && (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-1] === false)){
					//no wall
					if(9*myPlaceY+myPlaceX-1 === oppoPlace){
						//piece exist
						if(myPlaceX === 1){
							//back of oppoPlace is the left end
							if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === true){
								//cannot move up
								if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === false){
									//can move down!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
									numslen += 1;
								}
							} else if(qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === true){
								//cannot move down
								if(qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === false){
									//can move up!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move down and up!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else if((qbObj.state.vSpaces[8*myPlaceY+myPlaceX-2] === true) || (qbObj.state.vSpaces[8*(myPlaceY-1)+myPlaceX-2] === true)){
							//back of oppoPlace is  wall
							if((qbObj.state.hSpaces[8*myPlaceY+myPlaceX-2] === true) || (qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === true)){
								//cannot move up
								if((qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-2] === false) && (qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === false)){
									//can move down!
									movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
									numslen += 1;
								}
							} else if((qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-2] === true) || (qbObj.state.hSpaces[8*(myPlaceY-1)+myPlaceX-1] === true)){
								//cannot move down
								if((qbObj.state.hSpaces[8*myPlaceY+myPlaceX-2] === false) && (qbObj.state.hSpaces[8*myPlaceY+myPlaceX-1] === false)){
									//can move up!
									movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
									numslen += 1;
								}
							} else {
								//can move down and up!
								movableNums[numslen] = 9*(myPlaceY-1)+myPlaceX-1;
								numslen += 1;
								movableNums[numslen] = 9*(myPlaceY+1)+myPlaceX-1;
								numslen += 1;
							}
						} else {
							//back of oppoPlace is free space
							//movable!
							movableNums[numslen] = 9*myPlaceY+myPlaceX-2;
							numslen += 1;
						}
					} else {
						//no piece
						//movable!
						movableNums[numslen] = 9*myPlaceY+myPlaceX-1;
						numslen += 1;
					}
				}
			}
		}
	}

	function highlightOn(obj, bs){
		var tMargin = parseInt(bs/3, 10);
		var length = parseInt(bs/6, 10);
		if(length === 0){
			length = 1;
		}

		if(obj.hasClass('qb_piece')) {
			obj.css({
				width: 4*bs-2*tMargin-2*length,
				height: 4*bs-2*tMargin-2*length
			});
		} else if(obj.hasClass('qb_hwall')){
			obj.css({
				width: 9*bs-2*length,
				height: bs-2*length
			});
		} else if(obj.hasClass('qb_vwall')){
			obj.css({
				width: bs-2*length,
				height: 9*bs-2*length
			});
		}

		obj.css({
			borderStyle: 'solid',
			borderWidth: length
		}).addClass('qb_highlighted');
	}

	function highlightOff(obj, bs){
		var tMargin = parseInt(bs/3, 10);

		if(obj.hasClass('qb_piece')) {
			obj.css({
				width: 4*bs-2*tMargin,
				height: 4*bs-2*tMargin
			});
		} else if(obj.hasClass('qb_hwall')){
			obj.css({
				width: 9*bs,
				height: bs
			});
		} else if(obj.hasClass('qb_vwall')){
			obj.css({
				width: bs,
				height: 9*bs
			});
		}

		obj.css({
			borderStyle: 'none',
		}).removeClass('qb_highlighted');
	}

	function seekHLTarget(el, qbObj){
		var t = $(el);
		if(qbObj.state.lastmove.pw === 0){
			//piece
			if(qbObj.state.lastmove.wb === 0){
				return t.find('.qb_piece_white');
			} else {
				return t.find('.qb_piece_black');
			}
		} else {
			//wall
			if(qbObj.state.hSpaces[qbObj.state.lastmove.place] === true){
				if(qbObj.state.lastmove.wb === 0){
					return t.find('.qb_wwall.qb_hwall').eq(qbObj.state.lastmove.place);
				} else {
					return t.find('.qb_bwall.qb_hwall').eq(qbObj.state.lastmove.place);
				}
			} else {
				if(qbObj.state.lastmove.wb === 0){
					return t.find('.qb_wwall.qb_vwall').eq(qbObj.state.lastmove.place);
				} else {
					return t.find('.qb_bwall.qb_vwall').eq(qbObj.state.lastmove.place);
				}
			}
		}
	}

	function initqbObj(qbObj){
		qbObj.fState = {};
		qbObj.fState.lastmove = {};
		qbObj.rState = {};
		qbObj.rState.lastmove = {};
		qbObj.state = {};
		qbObj.state.hSpaces = [];
		qbObj.state.vSpaces = [];
		qbObj.state.lastmove = {};
		qbObj.record = {};

		qbObj.inv = false;
		qbObj.gray = false;
		qbObj.highlight = false;
		qbObj.recMode = false;

		resetqbObj(qbObj);
	}

	function resetqbObj(qbObj){
		var i;

		qbObj.hasState = false;
		qbObj.hasRecord = false;
		qbObj.recMode = false;

		qbObj.fState.whWalls = [];
		qbObj.fState.wvWalls = [];
		qbObj.fState.bhWalls = [];
		qbObj.fState.bvWalls = [];
		qbObj.fState.lastmove.wb = null;
		qbObj.fState.lastmove.pw = null;
		qbObj.fState.lastmove.place = null;

		qbObj.rState.hasState = false;
		qbObj.rState.wPiece = null;
		qbObj.rState.bPiece = null;
		qbObj.rState.whWalls = [];
		qbObj.rState.wvWalls = [];
		qbObj.rState.bhWalls = [];
		qbObj.rState.bvWalls = [];
		qbObj.rState.whWallNum = null;
		qbObj.rState.wvWallNum = null;
		qbObj.rState.bhWallNum = null;
		qbObj.rState.bvWallNum = null;
		qbObj.rState.lastmove.wb = null;
		qbObj.rState.lastmove.pw = null;
		qbObj.rState.lastmove.place = null;
		qbObj.rState.turnNum = null;

		qbObj.state.wPiece = 4;
		qbObj.state.bPiece = 76;
		qbObj.state.whWallNum = 0;
		qbObj.state.wvWallNum = 0;
		qbObj.state.bhWallNum = 0;
		qbObj.state.bvWallNum = 0;
		for(i=0; i<64; i++){
			qbObj.state.hSpaces[i] = false;
			qbObj.state.vSpaces[i] = false;
		}
		qbObj.state.lastmove.wb = null;
		qbObj.state.lastmove.pw = null;
		qbObj.state.lastmove.place = null;

		qbObj.state.turnNum = 1;

		qbObj.record.moveNum = 0;
		qbObj.record.moves = [];
		qbObj.record.currentNum = 0;
		qbObj.record.recStartNum = null;
	}

	function base64Encode(el, qbObj){
		var t = $(el);
		var qbCode;
		var i, len, num, num2, num3, num4, twhWalls, twvWalls, tbhWalls, tbvWalls, twhWallNum, twvWallNum, tbhWallNum, tbvWallNum;
		var bin = [];

		if(qbObj.recMode){
			//rec
			if(qbObj.rState.hasState){
				//have state
				//flags
				numToBin(bin, 1, 1);
				numToBin(bin, 1, 1);
				//state
				num = qbObj.rState.wPiece;
				numToBin(bin, num, 7);
				num = qbObj.rState.bPiece;
				numToBin(bin, num, 7);

				num = qbObj.rState.whWallNum;
				numToBin(bin, num, 4);
				for(i=0; i<qbObj.rState.whWallNum; i++){
					num = qbObj.rState.whWalls[i];
					numToBin(bin, num, 6);
				}

				num = qbObj.rState.wvWallNum;
				numToBin(bin, num, 4);
				for(i=0; i<qbObj.rState.wvWallNum; i++){
					num = qbObj.rState.wvWalls[i];
					numToBin(bin, num, 6);
				}

				num = qbObj.rState.bhWallNum;
				numToBin(bin, num, 4);
				for(i=0; i<qbObj.rState.bhWallNum; i++){
					num = qbObj.rState.bhWalls[i];
					numToBin(bin, num, 6);
				}

				num = qbObj.rState.bvWallNum;
				numToBin(bin, num, 4);
				for(i=0; i<qbObj.rState.bvWallNum; i++){
					num = qbObj.rState.bvWalls[i];
					numToBin(bin, num, 6);
				}

				num = qbObj.rState.lastmove.wb;
				numToBin(bin, num, 1);
				num = qbObj.rState.lastmove.pw;
				numToBin(bin, num, 1);
				if(qbObj.rState.lastmove.pw === 1){
					num = qbObj.rState.lastmove.place;
					numToBin(bin, num, 6);
				}

				num = qbObj.rState.turnNum;
				numToBin(bin, num, 10);
			} else {
				//no state
				numToBin(bin, 0, 1);
				numToBin(bin, 1, 1);
			}

			//record
			num = qbObj.record.currentNum - qbObj.record.recStartNum;
			numToBin(bin, num, 10);

			for(i=0; i<num; i++){
				num2 = qbObj.record.moves[i + qbObj.record.recStartNum].pw;
				if(num2 === 0){
					//piece
					numToBin(bin, 0, 1);
					num3 = qbObj.record.moves[i + qbObj.record.recStartNum].place - qbObj.record.moves[i + qbObj.record.recStartNum].backPlace;
					switch(num3){
						case 9:
						case 18:
							num4 = 0;
							break;
						case 10:
							num4 = 1;
							break;
						case 1:
						case 2:
							num4 = 2;
							break;
						case -8:
							num4 = 3;
							break;
						case -9:
						case -18:
							num4 = 4;
							break;
						case -10:
							num4 = 5;
							break;
						case -1:
						case -2:
							num4 = 6;
							break;
						case 8:
							num4 = 7;
							break;
					}
					numToBin(bin, num4, 3);
				} else {
					//wall
					numToBin(bin, 1, 1);
					num3 = qbObj.record.moves[i + qbObj.record.recStartNum].hv;
					numToBin(bin, num3, 1);
					num3 = qbObj.record.moves[i + qbObj.record.recStartNum].place;
					numToBin(bin, num3, 6);
				}
			}
		} else {
			//snap
			//flags
			numToBin(bin, 1, 1);
			numToBin(bin, 0, 1);
			//state
			num = qbObj.state.wPiece;
			numToBin(bin, num, 7);
			num = qbObj.state.bPiece;
			numToBin(bin, num, 7);

			twhWalls = [];
			twvWalls = [];
			tbhWalls = [];
			tbvWalls = [];
			twhWallNum = 0;
			twvWallNum = 0;
			tbhWallNum = 0;
			tbvWallNum = 0;
			for(i=0; i<64; i++){
				if(qbObj.state.hSpaces[i]){
					if(t.find('.qb_hwall.qb_wwall').eq(i).css('opacity') === '1'){
						twhWalls[twhWallNum] = i;
						twhWallNum += 1;
					} else {
						tbhWalls[tbhWallNum] = i;
						tbhWallNum += 1;
					}
				}
				if(qbObj.state.vSpaces[i]){
					if(t.find('.qb_vwall.qb_wwall').eq(i).css('opacity') === '1'){
						twvWalls[twvWallNum] = i;
						twvWallNum += 1;
					} else {
						tbvWalls[tbvWallNum] = i;
						tbvWallNum += 1;
					}
				}
			}

			num = twhWallNum;
			numToBin(bin, num, 4);
			for(i=0; i<twhWallNum; i++){
				num = twhWalls[i];
				numToBin(bin, num, 6);
			}

			num = twvWallNum;
			numToBin(bin, num, 4);
			for(i=0; i<twvWallNum; i++){
				num = twvWalls[i];
				numToBin(bin, num, 6);
			}

			num = tbhWallNum;
			numToBin(bin, num, 4);
			for(i=0; i<tbhWallNum; i++){
				num = tbhWalls[i];
				numToBin(bin, num, 6);
			}

			num = tbvWallNum;
			numToBin(bin, num, 4);
			for(i=0; i<tbvWallNum; i++){
				num = tbvWalls[i];
				numToBin(bin, num, 6);
			}

			num = qbObj.state.lastmove.wb;
			numToBin(bin, num, 1);
			num = qbObj.state.lastmove.pw;
			numToBin(bin, num, 1);
			if(qbObj.state.lastmove.pw === 1){
				num = qbObj.state.lastmove.place;
				numToBin(bin, num, 6);
			}

			num = qbObj.state.turnNum;
			numToBin(bin, num, 10);
		}

		//bin to string
		num = bin.length%6;
		num2 = bin.length;
		if(num > 0 ){
			for(i=0; i<(6-num); i++){
				bin[num2+i] = 0;
			}
		}

		qbCode = '';
		len = parseInt(bin.length/6, 10);
		for(i=0; i<len; i++){
			num = binToNum(bin, 6*i, 6);
			qbCode += b64chars.charAt(num);
		}

		return qbCode;
	}

	function base64Decode(qbObj, qbCode){
		var tStr = String(qbCode);
		var i, len, num, p, wP, bP, startTurn, dMove;
		var bin = [];

		len = tStr.length;
		for(i=0; i<len; i++){
			num = b64idxs[tStr.charAt(i)];
			if(num == null) continue;

			bin[6*i] = (num >>> 5) & 1;
			bin[6*i+1] = (num >>> 4) & 1;
			bin[6*i+2] = (num >>> 3) & 1;
			bin[6*i+3] = (num >>> 2) & 1;
			bin[6*i+4] = (num >>> 1) & 1;
			bin[6*i+5] = num & 1;
		}

		resetqbObj(qbObj);

		p = 2;
		if(bin[0]){
			qbObj.hasState = true;

			qbObj.state.wPiece = binToNum(bin, p, 7);
			p += 7;
			qbObj.state.bPiece = binToNum(bin, p, 7);
			p += 7;


			qbObj.state.whWallNum = binToNum(bin, p, 4);
			p += 4;
			len = qbObj.state.whWallNum;
			for(i=0; i<len; i++){
				num = binToNum(bin, p, 6);
				p += 6;
				qbObj.fState.whWalls[i] = num;
				qbObj.state.hSpaces[num] = true;
			}

			qbObj.state.wvWallNum = binToNum(bin, p, 4);
			p += 4;
			len = qbObj.state.wvWallNum;
			for(i=0; i<len; i++){
				num = binToNum(bin, p, 6);
				p += 6;
				qbObj.fState.wvWalls[i] = num;
				qbObj.state.vSpaces[num] = true;
			}

			qbObj.state.bhWallNum = binToNum(bin, p, 4);
			p += 4;
			len = qbObj.state.bhWallNum;
			for(i=0; i<len; i++){
				num = binToNum(bin, p, 6);
				p += 6;
				qbObj.fState.bhWalls[i] = num;
				qbObj.state.hSpaces[num] = true;
			}

			qbObj.state.bvWallNum = binToNum(bin, p, 4);
			p += 4;
			len = qbObj.state.bvWallNum;
			for(i=0; i<len; i++){
				num = binToNum(bin, p, 6);
				p += 6;
				qbObj.fState.bvWalls[i] = num;
				qbObj.state.vSpaces[num] = true;
			}

			qbObj.fState.lastmove.wb = qbObj.state.lastmove.wb = bin[p];
			p += 1;
			qbObj.fState.lastmove.pw = qbObj.state.lastmove.pw = bin[p];
			p += 1;
			if(qbObj.state.lastmove.pw === 1){
				qbObj.fState.lastmove.place = qbObj.state.lastmove.place = binToNum(bin, p, 6);
				p += 6;
			}

			qbObj.state.turnNum = binToNum(bin, p, 10);
			p += 10;

		}

		if(bin[1]){
			qbObj.hasRecord = true;

			qbObj.record.moveNum = binToNum(bin, p, 10);
			p += 10;

			len = qbObj.record.moveNum;
			wP = qbObj.state.wPiece;
			bP = qbObj.state.bPiece;
			if((qbObj.state.lastmove.wb === null) || (qbObj.state.lastmove.wb === 1)){
				startTurn = 0;
			} else {
				startTurn = 1;
			}
			for(i=0; i<len; i++){
				qbObj.record.moves[i] = {};

				if((startTurn + i)%2 === 0) {
					qbObj.record.moves[i].wb = 0; //white turn
				} else {
					qbObj.record.moves[i].wb = 1; //black turn
				}

				qbObj.record.moves[i].pw = bin[p];
				p += 1;

				if(qbObj.record.moves[i].pw === 0){
					//piece
					num = binToNum(bin, p, 3);
					p += 3;

					switch(num){
						case 0:
							dMove = 9;
							break;
						case 1:
							dMove = 10;
							break;
						case 2:
							dMove = 1;
							break;
						case 3:
							dMove = -8;
							break;
						case 4:
							dMove = -9;
							break;
						case 5:
							dMove = -10;
							break;
						case 6:
							dMove = -1;
							break;
						case 7:
							dMove = 8;
							break;
					}

					if(qbObj.record.moves[i].wb){
						//black turn
						qbObj.record.moves[i].backPlace = bP;
						bP += dMove;
						if(bP === wP){
							bP += dMove;
						}
						qbObj.record.moves[i].place = bP;
					} else {
						//white turn
						qbObj.record.moves[i].backPlace = wP;
						wP += dMove;
						if(wP === bP){
							wP += dMove;
						}
						qbObj.record.moves[i].place = wP;
					}
				} else {
					//wall
					qbObj.record.moves[i].hv = bin[p];
					p += 1;
					qbObj.record.moves[i].place = binToNum(bin, p, 6);
					p += 6;
				}
			}
		}
	}

	function binToNum(bin, start, length){
		var i;
		var num = 0;
		for(i=0; i<length; i++){
			num += (bin[start+i] << (length-i-1));
		}
		return num;
	}

	function numToBin(bin, num, nbit){
		var i;
		var len = bin.length;
		for(i=0; i<nbit; i++){
			bin[len+i] = (num >>> (nbit-i-1)) & 1;
		}
	}

	// ========================================
// KEYBOARD SHORTCUTS (← BACK, → NEXT)
// ========================================
var qbActiveBoard = null;

$(document).on('keydown', function(e){

	// Don't clash with browser shortcuts.
	if(e.altKey || e.ctrlKey || e.metaKey || e.shiftKey){
		return;
	}

	// Don't hijack typing (the INPUT/REC textarea).
	if($(e.target).is('input, textarea, select, [contenteditable]')){
		return;
	}

	var which;
	if(e.key === 'ArrowLeft'){
		which = 'back';
	} else if(e.key === 'ArrowRight'){
		which = 'next';
	} else {
		return;
	}

	// Use the board the mouse last touched, or the first board.
	var t = qbActiveBoard ? $(qbActiveBoard) : $('.qb_freeboard').first();
	if(!t.length){
		return;
	}

	e.preventDefault(); // stop page scrolling

	// If the cover button is visible, the real button is disabled.
	if(t.find('.qb_b_' + which + '_c').css('display') !== 'none'){
		return;
	}

	t.find('.qb_b_' + which).trigger('click');
});

	//execute part
	$('.qb_freeboard').each(createWholeBoard);
});
