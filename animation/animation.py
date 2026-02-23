import os
import json
import time
import pygame

pygame.init()


def read_config_file():
    try:
        with open("config.json") as config:
            content = config.read()
            config = json.loads(content)
            return config
    except:
        return {}


def draw_background(screen,color):
    pygame.draw.rect(screen, color, [0, 0, config["screen_width"], config["screen_height"]])


def handle_events():
    for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                quit()

class Object2D:
    def __init__(self,assets_dir,animduration,x,y):
        self.x = x
        self.y = y
        self.images = []
        self.image_files = list(os.listdir(assets_dir))
        self.image_files.sort()

        for file in self.image_files:
            self.images.append(pygame.image.load(os.path.join(assets_dir,file)))

        self.frame = 0
        self.frame_step = 0
        self.animduration = animduration
        self.frame_duration = (self.animduration*config["fps"])//len(self.images)

    def render(self,screen):
        if self.frame_step < self.frame_duration:
            if self.frame < len(self.images):
                screen.blit(self.images[self.frame], (self.x,self.y))
            else:
                self.frame=0
            self.frame_step+=1
        else:
            self.frame_step = 0
            self.frame+=1

config = read_config_file()
screen = pygame.display.set_mode((config["screen_width"],config["screen_height"]))
clock = pygame.time.Clock()


guisantes = Object2D("Assets/",0.5,20,20)
zombinstein = Object2D("Tanglekelp/",8,100,150)
zombidito = Object2D("Zombidito/",6,400,300)


while True:
    handle_events()
    draw_background(screen,(255,255,255))

    guisantes.render(screen)
    zombidito.render(screen)
    zombinstein.render(screen)
 
    pygame.display.update() 
    clock.tick(config["fps"])
    
