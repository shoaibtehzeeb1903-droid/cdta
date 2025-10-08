// Blockly toolbox and custom blocks for movement/loops/logic
(function(){
  // Progressive block system based on level
  function createToolboxXml(levelId = 1) {
    console.log('🔧 Creating toolbox for level:', levelId);
    
    // Remove existing toolbox if it exists
    const existing = document.getElementById('toolbox');
    if (existing) {
      console.log('Removing existing toolbox');
      existing.remove();
    }
    
    const xml = document.createElement('xml');
    xml.setAttribute('id', 'toolbox');
    xml.setAttribute('style', 'display: none');

    // Movement category (Always available - Beginner)
    const catMove = document.createElement('category');
    catMove.setAttribute('name', '🎯 Move');
    catMove.setAttribute('colour', '#7ED957');

    catMove.appendChild(blockRef('move_forward'));
    catMove.appendChild(blockRef('turn_left'));
    catMove.appendChild(blockRef('turn_right'));

    // Loops (Available from Level 1 - Beginner)
    const catLoops = document.createElement('category');
    catLoops.setAttribute('name', '🔁 Loops');
    catLoops.setAttribute('colour', '#9C7BFF');
    catLoops.appendChild(blockRef('controls_repeat_ext'));

    xml.appendChild(catMove);
    xml.appendChild(catLoops);
    console.log('✅ Added Move and Loops');

    // Logic - Simple conditionals (Available from Level 6 - Intermediate)
    if (levelId >= 6) {
      console.log('✅ Level >= 6, adding Logic blocks');
      const catLogic = document.createElement('category');
      catLogic.setAttribute('name', '🤔 Logic');
      catLogic.setAttribute('colour', '#FFD66B');
      catLogic.appendChild(blockRef('if_path_clear'));
      catLogic.appendChild(blockRef('if_at_wall'));
      
      // Advanced Logic (Available from Level 11 - Advanced)
      if (levelId >= 11) {
        console.log('✅ Level >= 11, adding if_at_treasure');
        catLogic.appendChild(blockRef('if_at_treasure'));
      }
      
      xml.appendChild(catLogic);
    }

    // Variables (Available from Level 11 - Advanced, OPTIONAL)
    if (levelId >= 11) {
      console.log('✅ Level >= 11, adding Variables');
      const catVars = document.createElement('category');
      catVars.setAttribute('name', '📊 Variables (Advanced)');
      catVars.setAttribute('colour', '#FF6B9D');
      catVars.appendChild(blockRef('set_counter'));
      catVars.appendChild(blockRef('get_counter'));
      catVars.appendChild(blockRef('increment_counter'));
      xml.appendChild(catVars);
    }

    // Functions (Available from Level 11 - Advanced, OPTIONAL)
    if (levelId >= 11) {
      console.log('✅ Level >= 11, adding Functions');
      const catFuncs = document.createElement('category');
      catFuncs.setAttribute('name', '🔧 Functions (Advanced)');
      catFuncs.setAttribute('colour', '#FF9D6B');
      catFuncs.setAttribute('custom', 'PROCEDURE');
      xml.appendChild(catFuncs);
    }

    document.body.appendChild(xml);
    console.log('🎉 Toolbox created with', xml.children.length, 'categories');
    return xml;
  }

  function blockRef(type) {
    const block = document.createElement('block');
    block.setAttribute('type', type);
    if (type === 'controls_repeat_ext') {
      const val = document.createElement('value');
      val.setAttribute('name', 'TIMES');
      const shadow = document.createElement('shadow');
      shadow.setAttribute('type', 'math_number');
      const field = document.createElement('field');
      field.setAttribute('name', 'NUM');
      field.textContent = '3';
      shadow.appendChild(field);
      val.appendChild(shadow);
      block.appendChild(val);
    }
    return block;
  }

  // Custom blocks - Blockly must be loaded before this script
  if (!window.Blockly) {
    console.error('blocks.js: Blockly not loaded yet!');
  } else {
    Blockly.defineBlocksWithJsonArray([
      {
        "type": "move_forward",
        "message0": "move forward",
        "previousStatement": null,
        "nextStatement": null,
        "colour": 120,
        "tooltip": "Move one step forward",
        "helpUrl": ""
      },
      {
        "type": "turn_left",
        "message0": "turn left",
        "previousStatement": null,
        "nextStatement": null,
        "colour": 200,
        "tooltip": "Turn left",
        "helpUrl": ""
      },
      {
        "type": "turn_right",
        "message0": "turn right",
        "previousStatement": null,
        "nextStatement": null,
        "colour": 200,
        "tooltip": "Turn right",
        "helpUrl": ""
      },
      {
        "type": "if_path_clear",
        "message0": "if path ahead is clear %1 do %2",
        "args0": [
          {"type": "input_dummy"},
          {"type": "input_statement", "name": "DO"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 60,
        "tooltip": "Execute blocks if the path ahead is clear",
        "helpUrl": ""
      },
      {
        "type": "if_at_wall",
        "message0": "if wall ahead %1 do %2",
        "args0": [
          {"type": "input_dummy"},
          {"type": "input_statement", "name": "DO"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 60,
        "tooltip": "Execute blocks if there's a wall ahead",
        "helpUrl": ""
      },
      {
        "type": "if_at_treasure",
        "message0": "if at treasure %1 do %2",
        "args0": [
          {"type": "input_dummy"},
          {"type": "input_statement", "name": "DO"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 60,
        "tooltip": "Execute blocks if standing on treasure",
        "helpUrl": ""
      },
      {
        "type": "set_counter",
        "message0": "set counter to %1",
        "args0": [
          {"type": "field_number", "name": "VALUE", "value": 0, "min": 0, "max": 100}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 330,
        "tooltip": "Set the counter variable to a number",
        "helpUrl": ""
      },
      {
        "type": "get_counter",
        "message0": "counter",
        "output": "Number",
        "colour": 330,
        "tooltip": "Get the current counter value",
        "helpUrl": ""
      },
      {
        "type": "increment_counter",
        "message0": "increase counter by 1",
        "previousStatement": null,
        "nextStatement": null,
        "colour": 330,
        "tooltip": "Add 1 to the counter",
        "helpUrl": ""
      }
    ]);

    // Generators (create a list of commands for our interpreter)
    if (!Blockly.JavaScript) {
      console.error('blocks.js: Blockly.JavaScript not loaded yet!');
    } else {
      const ORDER = Blockly.JavaScript.ORDER_NONE;
      Blockly.JavaScript['move_forward'] = function(block) {
        return "MOVE();\n";
      };
      Blockly.JavaScript['turn_left'] = function(block) {
        return "TURN('L');\n";
      };
      Blockly.JavaScript['turn_right'] = function(block) {
        return "TURN('R');\n";
      };
      Blockly.JavaScript['if_path_clear'] = function(block) {
        const branch = Blockly.JavaScript.statementToCode(block, 'DO');
        return "if (IS_PATH_CLEAR()) {\n" + branch + "}\n";
      };
      Blockly.JavaScript['if_at_wall'] = function(block) {
        const branch = Blockly.JavaScript.statementToCode(block, 'DO');
        return "if (IS_WALL_AHEAD()) {\n" + branch + "}\n";
      };
      Blockly.JavaScript['if_at_treasure'] = function(block) {
        const branch = Blockly.JavaScript.statementToCode(block, 'DO');
        return "if (IS_AT_TREASURE()) {\n" + branch + "}\n";
      };
      Blockly.JavaScript['set_counter'] = function(block) {
        const value = block.getFieldValue('VALUE');
        return "SET_COUNTER(" + value + ");\n";
      };
      Blockly.JavaScript['get_counter'] = function(block) {
        return ["GET_COUNTER()", ORDER];
      };
      Blockly.JavaScript['increment_counter'] = function(block) {
        return "INCREMENT_COUNTER();\n";
      };
      console.log('✓ Custom blocks registered:', Object.keys(Blockly.Blocks).filter(k => k.startsWith('move_') || k.startsWith('turn_') || k.startsWith('if_')));
    }
  }

  window.BlocksConfig = {
    ensureToolbox: (levelId) => createToolboxXml(levelId)
  };
})();
