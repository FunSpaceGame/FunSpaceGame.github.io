// The order here is the default shelf order. Only link to verified storefronts.
export default [
  {
    slug: 'yarnmerge', name: 'Yarn Merge', subtitle: 'Wool Loops', category: 'Match', color: 'lilac',
    android: 'com.funspace.yarnmerge', fresh: true,
    intro: 'Which thread would you pull first? Wind yarn onto spools and match three of a kind to unravel a knitted picture.',
    steps: [
      ['Pick a spool', 'Look along the bottom edge of the picture. Pick a matching spool from the front of the queue.'],
      ['Follow the thread', 'Watch the spool wind up its color. As the stitches come loose, new colors drop into reach.'],
      ['Make a triple', 'Three matching spools merge into one. Use the two free slots to keep going until the last stitch is gone.']
    ],
    shots: [
      ['phone-01-level-0043.webp', 'Level 43 · Smiling star'],
      ['phone-02-level-0063.webp', 'Level 63 · Little dinosaur'],
      ['phone-03-level-0140.webp', 'Level 140 · Watermelon heart'],
      ['phone-04-level-0179.webp', 'Level 179 · Butterfly'],
      ['phone-05-level-0187.webp', 'Level 187 · Ringed planet']
    ]
  },
  {
    slug: 'pixelants', name: 'Pixel Ants', subtitle: 'Swarm Hunt', category: 'Puzzle', color: 'mint',
    android: 'com.funspace.pixelants', ios: 6799836370, fresh: true, tall: true,
    intro: 'A tiny ant can carry a whole pixel. Send your colony out in the right order to clear colorful pictures without a traffic jam.',
    steps: [
      ['Read the picture', 'Check which colors sit on the outside of the picture. Those are the blocks your workers can reach first.'],
      ['Send an ant', 'Choose a worker that matches an exposed block. Watch which color comes to the front of the queue next.'],
      ['Leave a way home', 'Keep a path open for returning ants. There’s no timer, so take a moment to plan the next trip.']
    ],
    shots: [['screenshot-1.jpg', 'Color matching'], ['screenshot-2.jpg', 'Statue of Liberty'], ['screenshot-3.jpg', 'Fox mask'], ['screenshot-4.jpg', 'Advanced swarm puzzle']]
  },
  {
    slug: 'dogdoku', name: 'Dogdoku', subtitle: 'Queen Logic Sudoku', category: 'Puzzle', color: 'peach',
    ios: 6779622309, tall: true,
    intro: 'Every puppy needs a patch of its own. Find the one spot in each colored region where a pup can sit without touching a neighbor.',
    steps: [
      ['Scout the colors', 'Each colored region needs exactly one puppy. Start with the smallest patch.'],
      ['Rule out squares', 'A puppy takes its whole row and column. Cross out the other squares in both.'],
      ['Check the corners', 'Puppies can’t touch, even diagonally. Look for the region with just one square left.']
    ]
  },
  {
    slug: 'diamondcolor', name: 'Diamond Coloring', subtitle: 'Jewel Sort', category: 'Puzzle', color: 'sky',
    android: 'com.funspace.diamondcolor', ios: 6762190414,
    intro: 'Turn a tray of loose gems into a sparkling picture. Sort the colors and watch each tiny diamond find its place.',
    steps: [
      ['Find a color', 'Pick a group of diamonds and look for spaces of the same color on the canvas.'],
      ['Use your tray', 'Set gems aside to reach the ones underneath. Keep a little space free for the next color.'],
      ['Finish the picture', 'Fill the last few gaps and step back to see the full design. Take as long as you like.']
    ],
    shots: [1, 2, 3, 4].map(n => [`screenshot-${n}.png`, `Diamond art · Board ${n}`])
  },
  {
    slug: 'skewer', name: 'Skewer Master', subtitle: 'Grill Sort', category: 'Match', color: 'peach',
    android: 'com.funspace.skewer', ios: 6755769251,
    intro: 'The grill is full and the orders are coming in. Slide skewers into matching sets of three to serve the next customer.',
    steps: [
      ['Check the grill', 'Look for two matching skewers already cooking side by side.'],
      ['Slide one over', 'Move a skewer to a free spot. Three of the same kind together clear the grill space.'],
      ['Serve the order', 'Use the empty spots to uncover more skewers and finish the orders before time runs out.']
    ]
  },
  {
    slug: 'hole', name: 'Hole Swallow All', subtitle: 'Eat All', category: 'Arcade', color: 'rose',
    android: 'com.funspace.holeswallow', ios: 6748628998,
    intro: 'Start with a tiny black hole and a table piled high with things to eat. How big can you grow before the last bite?',
    steps: [
      ['Start small', 'Drag the hole underneath tiny objects and let them tumble in.'],
      ['Make a sweep', 'Follow rows of little objects to grow quickly. Circle back for anything too big to fit the first time.'],
      ['Find the targets', 'Check the list for the objects you still need. Steer under each one to finish the level.']
    ],
    shots: [1, 2, 3, 4].map(n => [`screenshot-${n}.png`, `Hole Swallow All · Stage ${n}`])
  },
  {
    slug: 'triplerotate', name: 'Triple Rotate', subtitle: 'Balloon Match', category: 'Match', color: 'sky',
    android: 'com.funspace.triplerotate', ios: 6743780694,
    intro: 'Two striped balloons are easy to spot. Where’s the third? Spin a floating cluster of toys and balloons to find the missing match.',
    steps: [
      ['Turn the cluster', 'Drag to see the other side. Check the colors and patterns on the balloons.'],
      ['Pick three', 'Tap three identical pieces to remove them. Try finishing one set before starting the next.'],
      ['Look inside', 'As the outer layer disappears, rotate again to reach the pieces hidden in the middle.']
    ]
  },
  {
    slug: 'juicerun', name: 'Juice Run', category: 'Arcade', color: 'mint',
    android: 'com.funspace.juicerun', ios: 1598590896,
    intro: 'Race a glass of juice down a tropical track. Sip the right colors to grow and see how much you can pour at the finish line.',
    steps: [
      ['Pick a lane', 'Slide left and right to steer toward cups that match your juice.'],
      ['Watch your color', 'Matching drinks make your glass grow. Dodge other colors and watch for changes along the track.'],
      ['Make it to the end', 'Keep your glass full through the last stretch to pour a bigger drink at the finish.']
    ]
  },
  {
    slug: 'balloonbounce', name: 'Thorn and Balloons', subtitle: 'Bounce Pop', category: 'Arcade', color: 'sky',
    android: 'com.funspace.balloonbounce', ios: 1611756991, landscape: true,
    intro: 'How many balloons can you pop in one shot? Aim a spiky ball at the walls and let each bounce carry it deeper into the puzzle.',
    steps: [
      ['Line up a shot', 'Pull back to set the angle and strength. Look for an opening between the walls.'],
      ['Let it fly', 'Release the ball. A bounce off the ceiling can reach balloons tucked behind a barrier.'],
      ['Clear the room', 'Watch where the ball lands. A small change in angle can bring the last balloon within reach.']
    ]
  },
  {
    slug: 'goodsmerge', name: 'Goods Merge', subtitle: '3D Goods Sorting', category: 'Match', color: 'peach',
    android: 'com.funspace.goodsmerge', ios: 6463769915,
    intro: 'A can here, a bottle there. Get the supermarket shelves back in order by bringing three identical groceries together.',
    steps: [
      ['Scan the shelves', 'Find a shelf with a pair of matching groceries and room for one more.'],
      ['Make a set', 'Drag a third matching item onto the shelf to clear all three.'],
      ['Check the back', 'Empty the front row to uncover more items. Save an open spot for anything in the way.']
    ]
  }
];
