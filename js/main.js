document.querySelector(".control-buttons span").onclick = function () {
  let yourName = prompt("Wats Your Name?");

  if (yourName == null || yourName == "") {
    document.querySelector(".name span").innerHTML = "Unknown";
  } else {
    document.querySelector(".name span").innerHTML = yourName;
  }

  document.querySelector(".control-buttons").remove();
};
// ####################
let duration = 1000;

let blocksContainer = document.querySelector(".memory-game-blocks");

let blocks = Array.from(blocksContainer.children);

let orderRange = [...Array(blocks.length).keys()];

shuffle(orderRange);
//aadd Order Css Property To Game Blocks

blocks.forEach((block, index) => {
  block.style.order = orderRange[index];

  block.addEventListener("click", function () {
    flipBlock(block);
  });
});
//Flip Block Funcition
function flipBlock(selectedBlock) {
  selectedBlock.classList.add("is-flipped");

  //collect All Flipped cards
  let allFlippedBlocks = blocks.filter((flippedBlock) =>
    flippedBlock.classList.contains("is-flipped")
  );
  //if Theres Two selected Blocks
  if (allFlippedBlocks.length === 2) {
    // stop clicking function
    stopClicking();
    checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);
  }
}

//Stop Clicking Function
function stopClicking() {
  // Add Class No Clicking On main Container
  blocksContainer.classList.add("no-clicking");

  setTimeout(() => {
    blocksContainer.classList.remove("no-clicking");
  }, duration);
}
//check Matched Blocks
function checkMatchedBlocks(firstBlock, secondBlock) {
  if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");
    firstBlock.classList.add("has-match");
    secondBlock.classList.add("has-match");

    document.getElementById("success").play();
  } else {
    let triesElement = document.querySelector(".tries span");
    triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;
    setTimeout(() => {
      firstBlock.classList.remove("is-flipped");
      secondBlock.classList.remove("is-flipped");
    }, duration);
    document.getElementById("fail").play();

  }
}

// function checkGameOver() {
//   let allBlocks = blocksContainer.querySelectorAll(".memory-game-blocks .has-match");
//   if (allBlocks.length === blocks.length) {
//     document.querySelector(".control-buttons").style.display = "block";
//     document.querySelector(".control-buttons span").innerHTML = "Congratulations";
//     document.querySelector(".control-buttons span").style.color = "#18a200";
//     document.querySelector(".again").style.display = "block";   
//   }
  document.querySelector(".again").onclick = function () {
    // Reset Game
    blocks.forEach((block) => { 
      block.classList.remove("is-flipped", "has-match");
    });
  }
//     orderRange = [...Array(blocks.length).keys()];
//     shuffle(orderRange);
// }
//     blocks.forEach((block, index) => {
//       block.style.order = orderRange[index];
//     });
//     document.querySelector(".control-buttons").style.display = "none";
//     document.querySelector(".again").style.display = "none";
//     document.querySelector(".tries span").innerHTML = 0;
//     document.querySelector(".name span").innerHTML = "Unknown";
//     blocksContainer.classList.remove("no-clicking");
//     document.getElementById("success").pause();
//     document.getElementById("fail").pause();
// }

//shuffle Function
function shuffle(array) {
  let current = array.length,
    temp,
    random;

  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;
    temp = array[current];
    array[current] = array[random];
    array[random] = temp;
  }
  return array;
}
