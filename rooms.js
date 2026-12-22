/* ========================================
   CONVENIENT RESORT — ROOM DIRECTORY
======================================== */


/* Building Information */

const buildingDirectory = {

    main: {
        nameKey: "mapMainBuilding",
        accessKey: "accessKeyRequired"
    },

    left: {
        nameKey: "mapLeftWing",
        accessKey: "accessDirect"
    },

    right: {
        nameKey: "mapRightWing",
        accessKey: "accessDirect"
    }

};


/* Generate Room Number Range */

function createRoomRange(start, end, excluded = []) {

    return Array.from(
        { length: end - start + 1 },
        (_, index) => start + index
    )
    .filter(room => !excluded.includes(room))
    .map(String);

}


/* Room Groups */

const roomGroups = [

    // Main Building — Floor 1
    {
        building: "main",
        floor: 1,
        rooms: createRoomRange(101, 117, [113]),
        map: "main-building"
    },

    // Main Building — Floor 2
    {
        building: "main",
        floor: 2,
        rooms: createRoomRange(201, 218, [209, 213]),
        map: "main-building"
    },

    // Main Building — Floor 3
    {
        building: "main",
        floor: 3,
        rooms: createRoomRange(301, 318, [313]),
        map: "main-building"
    },

    // Main Building — Floor 4
    {
        building: "main",
        floor: 4,
        rooms: createRoomRange(401, 418, [413]),
        map: "main-building"
    },

    // Main Building — Floor 5
    {
        building: "main",
        floor: 5,
        rooms: ["501"],
        map: "main-building"
    },

    // Left Wing — Floor 1
    {
        building: "left",
        floor: 1,
        rooms: createRoomRange(118, 120),
        map: "left-wing"
    },

    // Right Wing — Floor 1
    {
        building: "right",
        floor: 1,
        rooms: ["121", "124"],
        map: "right-wing-floor-1"
    },

    // Right Wing — Floor 2
    {
        building: "right",
        floor: 2,
        rooms: createRoomRange(219, 222),
        map: "right-wing-floor-2"
    }

];


/* Build Room Directory */

const roomDirectory = Object.create(null);

roomGroups.forEach(group => {

    group.rooms.forEach(roomNumber => {

        if (Object.hasOwn(roomDirectory, roomNumber)) {
            throw new Error(
                `Duplicate room number: ${roomNumber}`
            );
        }

        roomDirectory[roomNumber] = {

            building: group.building,
            floor: group.floor,
            map: group.map,

            nameKey:
                buildingDirectory[group.building].nameKey,

            accessKey:
                buildingDirectory[group.building].accessKey

        };

    });

});
