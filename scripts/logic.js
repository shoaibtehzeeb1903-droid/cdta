// Bridge from Blockly JS to gameplay actions
(function(){
  // Execute generated code by mapping to provided API
  function runProgram(code, api) {
    // Execute the code in a sandboxed function with all API methods
    const fn = new Function(
      'MOVE', 
      'TURN', 
      'IS_PATH_CLEAR', 
      'IS_WALL_AHEAD', 
      'IS_AT_TREASURE',
      'SET_COUNTER',
      'GET_COUNTER',
      'INCREMENT_COUNTER',
      code
    );
    fn(
      api.MOVE, 
      api.TURN, 
      api.IS_PATH_CLEAR, 
      api.IS_WALL_AHEAD, 
      api.IS_AT_TREASURE,
      api.SET_COUNTER,
      api.GET_COUNTER,
      api.INCREMENT_COUNTER
    );
  }

  window.BlockLogic = { runProgram };
})();
